// resolveBlueprint: a blueprint's choices applied here, mirroring dimos's solidify() and the gateway's /graph (checked by its test_resolve_blueprint)

/** A value JSON can't hold as is, tagged by the gateway: `$class` for a class, `$function` for a function, else `$type`. */
export type Tagged = { $class: string } | { $function: string } | { $type: string; [key: string]: unknown }

/** One field of a module's config class: its type, default (a secret's as •••) and description. */
export interface ConfigField {
    type: string
    default: unknown
    description: string | null
    required: boolean
    secret: boolean
    base: boolean
    choices?: unknown[]
    schema?: unknown
    json_compatible?: boolean
}

/** What every instance of a module class shares. */
export interface CompositionClass {
    /** its name in a blueprint when not given one (instance_name) */
    name: string
    /** its name in dimos's module registry */
    registry: string
    /** its streams by their own names, before any remapping */
    streams: Record<string, { direction: string; type: string }>
    /** the Spec or module references it's handed */
    module_refs: Record<string, { spec: string; optional: boolean }>
    /** its config class's fields, or why they couldn't be read */
    config: Record<string, ConfigField> | { error: string }
}

/** One .remappings() entry: its module (by class or instance), the stream, and its new name or the class it's handed. */
export type CompositionRemapping = ({ class: string } | { instance: string }) & { stream: string; to: string | Tagged }

/** A .transports() entry: the topic it shows, the topic string a namespace moves (null: it can't), and the transport. */
export interface CompositionTransport {
    stream: string
    type: string
    topic: string | null
    raw: string | null
    transport: unknown
}

/** A call made on a node, as written: its method and arguments (ones left at their defaults left out). */
export type CompositionCall =
    | { remappings: CompositionRemapping[] }
    | { namespace: { prefix: string; shared?: string[]; share_tf?: boolean } }
    | { transports: CompositionTransport[] }
    | { global_config: Record<string, unknown> }
    | { disabled_modules: string[] }
    | {
        hosted: {
            host?: string
            tags?: Record<string, string | boolean>
            prefer?: string
            local?: boolean
            minimum?: Record<string, number>
            modules?: string[]
        }
    }
    | { requirements: unknown[] }
    | { configurators: unknown[] }

/** Module.blueprint(**kwargs): its class and the kwargs as given (a secret as •••). */
export interface CompositionModule {
    module: string
    kwargs: Record<string, unknown>
}

/** A node of the blueprint as its code wrote it; `calls` are the calls made on it, in order. */
export type CompositionNode =
    | CompositionModule & { calls?: CompositionCall[] }
    | { blueprint: CompositionModule[]; calls?: CompositionCall[] }
    | { autoconnect: CompositionNode[]; calls?: CompositionCall[] }
    | { choice: string; default: string | null; choices: Record<string, CompositionNode> }

/** GET /catalog/blueprints/{name}'s `composition`: the blueprint with nothing applied, and its module classes. */
export interface Composition {
    tree: CompositionNode
    classes: Record<string, CompositionClass>
}

export interface ResolvedStream {
    name: string
    type: string
    direction: string
    /** the name it's wired under after remappings: streams sharing it are one topic */
    wire: string | null
    topic: string | null
}

export interface ResolvedModule {
    name: string
    class: string
    module: string
    streams: ResolvedStream[]
    kwargs: Record<string, unknown>
}

export interface ResolvedBlueprint {
    /** every active choice's option: the picks, else its default */
    picks: Record<string, string>
    modules: ResolvedModule[]
    globalConfig: Record<string, unknown>
}

/** A pick names no active choice or no option of it, or a choice without a default isn't picked. */
export class ChoiceResolutionError extends Error {}

interface SolidModule {
    name: string
    class: string
    module: string
    streams: { name: string; type: string; direction: string }[]
    kwargs: Record<string, unknown>
}

interface Solid {
    modules: SolidModule[]
    disabled: string[]
    remap: Map<string, string | null>
    transports: Map<string, CompositionTransport>
    globalConfig: Record<string, unknown>
}

/** A remapping's stream name; null for a module reference's class or Spec. */
const streamName = (to: string | Tagged): string | null => typeof to === "string" ? to : null
const pair = (first: string, second: string) => `${first}\u0000${second}`
const NAMESPACE_PREFIX = /^[A-Za-z0-9_]+$/
/** Module.name: the class's own name lowercased, unless the class says otherwise */
const className = (path: string, classes: Record<string, CompositionClass>) =>
    classes[path]?.name ?? (path.split(".").pop() ?? path).toLowerCase()

function moduleOf(node: CompositionModule, classes: Record<string, CompositionClass>): SolidModule {
    const known = classes[node.module]
    const given = node.kwargs.instance_name
    return {
        name: typeof given === "string" ? given : className(node.module, classes),
        class: node.module,
        module: known?.registry ?? node.module.split(".").pop() ?? node.module,
        streams: Object.entries(known?.streams ?? {}).map(([name, stream]) => ({ name, ...stream })),
        kwargs: node.kwargs,
    }
}

const empty = (modules: SolidModule[]): Solid => ({
    modules,
    disabled: [],
    remap: new Map(),
    transports: new Map(),
    globalConfig: {},
})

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

function instanceKey(solid: Solid, entry: CompositionRemapping, classes: Record<string, CompositionClass>): string {
    if ("instance" in entry) {
        return entry.instance
    }
    const names = solid.modules.filter((each) => each.class === entry.class).map((each) => each.name)
    if (names.length > 1) {
        throw new Error(
            `${entry.class} has multiple instances in this blueprint (${names.sort().join(", ")}). ` +
                "Pass the instance name instead of the class.",
        )
    }
    return names[0] ?? className(entry.class, classes)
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
        return { ...module, name, kwargs: { ...module.kwargs, instance_name: name } }
    })
    for (const [key, value] of solid.remap) {
        if (value === null) {
            const [instance, ref] = key.split("\u0000")
            remap.set(pair(`${prefix}/${instance}`, ref), null)
        }
    }
    const transports = new Map<string, CompositionTransport>()
    for (const transport of solid.transports.values()) {
        if (sharedSet.has(transport.stream)) {
            transports.set(pair(transport.stream, transport.type), transport)
            continue
        }
        if (transport.raw === null) {
            throw new Error(
                `Cannot namespace pinned transport on ${transport.stream}; pin it with an explicit topic instead.`,
            )
        }
        const raw = prefixedTopic(transport.raw, prefix)
        const stream = `${prefix}/${transport.stream}`
        transports.set(pair(stream, transport.type), { ...transport, stream, raw, topic: shownTopic(raw) })
    }
    return { ...solid, modules, remap, transports }
}

function applied(solid: Solid, call: CompositionCall, classes: Record<string, CompositionClass>): Solid {
    if ("remappings" in call) {
        const remap = new Map(solid.remap)
        for (const entry of call.remappings) {
            remap.set(pair(instanceKey(solid, entry, classes), entry.stream), streamName(entry.to))
        }
        return { ...solid, remap }
    }
    if ("namespace" in call) {
        const { prefix, shared = [], share_tf = true } = call.namespace
        return namespaced(solid, prefix, shared, share_tf)
    }
    if ("transports" in call) {
        const added = call.transports.map((entry) => [pair(entry.stream, entry.type), entry] as const)
        return { ...solid, transports: new Map([...solid.transports, ...added]) }
    }
    if ("disabled_modules" in call) {
        return { ...solid, disabled: [...solid.disabled, ...call.disabled_modules] }
    }
    if ("global_config" in call) {
        return { ...solid, globalConfig: { ...solid.globalConfig, ...call.global_config } }
    }
    // hosted, requirements, configurators: where modules run and what's checked before they start, not the graph
    return solid
}

/** solidify(): only the picked options are walked; each choice's option is its pick, else its default. */
function solidified(
    composition: Composition,
    picks: Record<string, string>,
): { solid: Solid; picks: Record<string, string> } {
    const { classes } = composition
    const active = new Map<string, string>()
    const choices = new Map<string, string>()
    const resolve = (node: CompositionNode): Solid => {
        if ("choice" in node) {
            // one ChoiceAtom composed twice is one choice; two different ones may not share a name
            const shape = JSON.stringify(node)
            if (choices.has(node.choice) && choices.get(node.choice) !== shape) {
                throw new ChoiceResolutionError(`Duplicate choice name: ${JSON.stringify(node.choice)}`)
            }
            choices.set(node.choice, shape)
            const value = picks[node.choice] ?? node.default
            const values = Object.keys(node.choices)
            if (value === null || value === undefined) {
                throw new ChoiceResolutionError(`choice '${node.choice}' is required: pick one of ${values.join(", ")}`)
            }
            if (!(value in node.choices)) {
                throw new ChoiceResolutionError(
                    `choice '${node.choice}' has no option '${value}': pick one of ${values.join(", ")}`,
                )
            }
            active.set(node.choice, value)
            return resolve(node.choices[value])
        }
        const content = "autoconnect" in node ? merged(node.autoconnect.map(resolve)) : empty(
            "blueprint" in node ? node.blueprint.map((each) => moduleOf(each, classes)) : [moduleOf(node, classes)],
        )
        return (node.calls ?? []).reduce((solid, call) => applied(solid, call, classes), content)
    }
    const solid = resolve(composition.tree)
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
