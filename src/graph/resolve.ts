// A blueprint's choices applied in the browser: the modules and topics dimos's solidify() and the gateway's /graph give,
// from the composition GET /catalog/blueprints/{name} answers (the blueprint with no choice applied), so a graph follows
// the picks as they change. Mirrors dimos/core/coordination/blueprints.py and experimental/gateway/introspect.py
// blueprint_modules; the gateway's test_resolve_blueprint checks every registered blueprint against them.

export interface CompositionStream {
    name: string
    type: string
    direction: string
}

export interface CompositionModule {
    name: string
    class: string
    module: string
    streams: CompositionStream[]
    config?: Record<string, unknown>
}

/** A pinned transport: the topic it shows, and the topic string a namespace moves (null: it can't be namespaced). */
export interface CompositionTransport {
    name: string
    type: string
    topic: string | null
    raw: string | null
}

/** A stream remapping; `to` is null for a module-ref remapping (a class or Spec), which wires no stream. */
export interface CompositionRemapping {
    instance: string
    stream: string
    to: string | null
}

export type ModuleKey = { instance: string } | { class: string; name: string }

export type CompositionOperation =
    | { op: "remappings"; entries: { module: ModuleKey; stream: string; to: string | null }[] }
    | { op: "transports"; entries: CompositionTransport[] }
    | { op: "disabled_modules"; classes: string[] }
    | { op: "global_config"; values: Record<string, unknown> }
    | { op: "namespace"; prefix: string; shared: string[]; share_tf: boolean }

export type Composition =
    | {
        kind: "blueprint"
        modules: CompositionModule[]
        disabled: string[]
        remappings: CompositionRemapping[]
        transports: CompositionTransport[]
        global_config?: Record<string, unknown>
    }
    | { kind: "meta"; parts: Composition[]; operations: CompositionOperation[] }
    | { kind: "choice"; id: string; default: string | null; options: { value: string; fragment: Composition }[] }

export interface ResolvedStream extends CompositionStream {
    /** the name it's wired under after remappings: streams sharing it are one topic */
    wire: string | null
    topic: string | null
}

export interface ResolvedModule {
    name: string
    class: string
    module: string
    streams: ResolvedStream[]
    config?: Record<string, unknown>
}

export interface ResolvedBlueprint {
    /** every active choice's option: the picks, else its default */
    picks: Record<string, string>
    modules: ResolvedModule[]
    globalConfig: Record<string, unknown>
}

/** A pick names no active choice or no option of it, or a choice without a default isn't picked. */
export class ChoiceResolutionError extends Error {}

interface Solid {
    modules: CompositionModule[]
    disabled: string[]
    remap: Map<string, string | null>
    transports: Map<string, CompositionTransport>
    globalConfig: Record<string, unknown>
}

const pair = (first: string, second: string) => `${first}\u0000${second}`
const NAMESPACE_PREFIX = /^[A-Za-z0-9_]+$/

function solidOf(blueprint: Extract<Composition, { kind: "blueprint" }>): Solid {
    return {
        modules: blueprint.modules,
        disabled: blueprint.disabled,
        remap: new Map(blueprint.remappings.map((entry) => [pair(entry.instance, entry.stream), entry.to])),
        transports: new Map(blueprint.transports.map((entry) => [pair(entry.name, entry.type), entry])),
        globalConfig: blueprint.global_config ?? {},
    }
}

/** autoconnect's merge: a module named again replaces the earlier one, keeping the later one's place. */
function merged(parts: Solid[]): Solid {
    const all = parts.flatMap((part) => part.modules)
    const last = new Map(all.map((module, index) => [module.name, index]))
    return {
        modules: all.filter((module, index) => last.get(module.name) === index),
        disabled: parts.flatMap((part) => part.disabled),
        remap: new Map(parts.flatMap((part) => [...part.remap])),
        transports: new Map(parts.flatMap((part) => [...part.transports])),
        globalConfig: Object.assign({}, ...parts.map((part) => part.globalConfig)),
    }
}

function instanceKey(solid: Solid, module: ModuleKey): string {
    if ("instance" in module) {
        return module.instance
    }
    const names = solid.modules.filter((each) => each.class === module.class).map((each) => each.name)
    if (names.length > 1) {
        throw new Error(
            `${module.class} has multiple instances in this blueprint (${names.sort().join(", ")}). ` +
                "Pass the instance name instead of the class.",
        )
    }
    return names[0] ?? module.name
}

const effectiveName = (remap: Map<string, string | null>, instance: string, stream: string): string | null =>
    remap.has(pair(instance, stream)) ? remap.get(pair(instance, stream))! : stream

const prefixedTopic = (topic: string, prefix: string) =>
    topic.startsWith("/") ? `/${prefix}${topic}` : `${prefix}/${topic}`
/** The gateway's spec_topic of a topic string: "/" + it without dimos/ and leading slashes. */
const shownTopic = (raw: string) => "/" + raw.replace(/^dimos\//, "").replace(/^\/+/, "")

function namespaced(solid: Solid, prefix: string, shared: string[], shareTf: boolean): Solid {
    if (!NAMESPACE_PREFIX.test(prefix)) {
        throw new Error(`Invalid namespace prefix ${JSON.stringify(prefix)}; use letters, digits and underscores`)
    }
    const listed = new Set(shared)
    if (listed.has("tf") && !shareTf) {
        throw new Error("shared lists 'tf' but share_tf=False")
    }
    const sharedSet = shareTf ? new Set([...listed, "tf"]) : listed
    const effectiveNames = new Set(
        solid.modules.flatMap((module) =>
            module.streams.map((stream) => effectiveName(solid.remap, module.name, stream.name))
                .filter((name): name is string => name !== null)
        ),
    )
    const unknown = [...listed].filter((name) => !effectiveNames.has(name))
    if (unknown.length) {
        throw new Error(
            `shared names ${JSON.stringify(unknown.sort())} do not match any stream in the namespaced blueprint`,
        )
    }
    const remap = new Map<string, string | null>()
    const modules = solid.modules.map((module) => {
        const name = `${prefix}/${module.name}`
        for (const stream of module.streams) {
            const effective = effectiveName(solid.remap, module.name, stream.name)
            if (effective === null) {
                continue
            }
            if (sharedSet.has(effective)) {
                if (solid.remap.has(pair(module.name, stream.name))) {
                    remap.set(pair(name, stream.name), effective)
                }
            } else {
                remap.set(pair(name, stream.name), `${prefix}/${effective}`)
            }
        }
        return { ...module, name }
    })
    for (const [key, value] of solid.remap) {
        if (value === null) {
            const [instance, ref] = key.split("\u0000")
            remap.set(pair(`${prefix}/${instance}`, ref), null)
        }
    }
    const transports = new Map<string, CompositionTransport>()
    for (const transport of solid.transports.values()) {
        if (sharedSet.has(transport.name)) {
            transports.set(pair(transport.name, transport.type), transport)
            continue
        }
        if (transport.raw === null) {
            throw new Error(
                `Cannot namespace pinned transport on ${transport.name}; pin it with an explicit topic instead.`,
            )
        }
        const raw = prefixedTopic(transport.raw, prefix)
        const name = `${prefix}/${transport.name}`
        transports.set(pair(name, transport.type), { ...transport, name, raw, topic: shownTopic(raw) })
    }
    return { ...solid, modules, remap, transports }
}

function applied(solid: Solid, operation: CompositionOperation): Solid {
    switch (operation.op) {
        case "remappings": {
            const remap = new Map(solid.remap)
            for (const entry of operation.entries) {
                remap.set(pair(instanceKey(solid, entry.module), entry.stream), entry.to)
            }
            return { ...solid, remap }
        }
        case "transports":
            return {
                ...solid,
                transports: new Map([
                    ...solid.transports,
                    ...operation.entries.map((entry) => [pair(entry.name, entry.type), entry] as const),
                ]),
            }
        case "disabled_modules":
            return { ...solid, disabled: [...solid.disabled, ...operation.classes] }
        case "global_config":
            return { ...solid, globalConfig: { ...solid.globalConfig, ...operation.values } }
        case "namespace":
            return namespaced(solid, operation.prefix, operation.shared, operation.share_tf)
    }
}

/** solidify(): only the picked options are walked; each choice's option is its pick, else its default. */
function solidified(
    composition: Composition,
    picks: Record<string, string>,
): { solid: Solid; picks: Record<string, string> } {
    const active = new Map<string, string>()
    const choices = new Map<string, string>()
    const resolve = (part: Composition): Solid => {
        if (part.kind === "blueprint") {
            return solidOf(part)
        }
        if (part.kind === "meta") {
            return part.operations.reduce(applied, merged(part.parts.map(resolve)))
        }
        // one ChoiceAtom composed twice is one choice; two different ones may not share a name
        const shape = JSON.stringify(part)
        if (choices.has(part.id) && choices.get(part.id) !== shape) {
            throw new ChoiceResolutionError(`Duplicate choice name: ${JSON.stringify(part.id)}`)
        }
        choices.set(part.id, shape)
        const value = picks[part.id] ?? part.default
        const values = part.options.map((option) => option.value)
        if (value === null || value === undefined) {
            throw new ChoiceResolutionError(`choice '${part.id}' is required: pick one of ${values.join(", ")}`)
        }
        const option = part.options.find((each) => each.value === value)
        if (!option) {
            throw new ChoiceResolutionError(
                `choice '${part.id}' has no option '${value}': pick one of ${values.join(", ")}`,
            )
        }
        active.set(part.id, value)
        return resolve(option.fragment)
    }
    const solid = resolve(composition)
    const unused = Object.keys(picks).filter((id) => !active.has(id)).sort()
    if (unused.length) {
        throw new ChoiceResolutionError(`no active choice named ${unused.join(", ")}`)
    }
    return { solid, picks: Object.fromEntries(active) }
}

/** The modules `picks` resolve to, each stream with the name it's wired under and its topic, as GET .../graph gives. */
export function resolveBlueprint(composition: Composition, picks: Record<string, string> = {}): ResolvedBlueprint {
    const { solid, picks: active } = solidified(composition, picks)
    const disabled = new Set(solid.disabled)
    const modules = solid.modules.filter((module) => !disabled.has(module.class))
    const wired = new Map<string, Set<string>>()
    for (const module of modules) {
        for (const stream of module.streams) {
            const effective = effectiveName(solid.remap, module.name, stream.name)
            if (effective !== null) {
                wired.set(effective, (wired.get(effective) ?? new Set()).add(stream.type))
            }
        }
    }
    return {
        picks: active,
        globalConfig: solid.globalConfig,
        modules: modules.map((module) => ({
            ...module,
            streams: module.streams.map((stream) => {
                const wire = effectiveName(solid.remap, module.name, stream.name)
                const pinned = wire === null ? undefined : solid.transports.get(pair(wire, stream.type))
                const topic = wire === null
                    ? null
                    : pinned
                    ? pinned.topic
                    : wired.get(wire)!.size === 1
                    ? `/${wire}`
                    : null
                return { name: stream.name, type: stream.type, direction: stream.direction, wire, topic }
            }),
        })),
    }
}
