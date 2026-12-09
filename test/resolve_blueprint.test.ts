// resolveBlueprint: a composition's picks give the modules and topics Python's solidify() gives. The fixture is the
// dimos gateway's: experimental/gateway/tests/test_resolve_blueprint.py's WIRING blueprint, its composition and what
// Python resolved each pick set to (namespaces, a class remapping, a pinned topic, a disabled module, a nested choice).
import { test } from "vitest"
import { assertEquals, assertThrows } from "./assert.ts"
import fixture from "./fixtures/resolve_blueprint.json" with { type: "json" }

const { resolveBlueprint } = await import("../src/graph.ts")
type Composition = Parameters<typeof resolveBlueprint>[0]
const composition = fixture.composition as Composition

test("resolveBlueprint gives what Python resolves every pick set to", () => {
    for (const { picks, modules } of fixture.cases) {
        const resolved = resolveBlueprint(composition, picks as Record<string, string>).modules.map((
            { name, module, streams, ...rest },
        ) => ({
            name,
            class: rest.class,
            module,
            streams,
        }))
        assertEquals(resolved, modules)
    }
})

test("resolveBlueprint fills in each active choice's default and says the picks", () => {
    assertEquals(resolveBlueprint(composition, {}).picks, { cameras: "two", planning: "on", recorder: "off" })
    assertEquals(resolveBlueprint(composition, { planning: "off" }).picks, { cameras: "two", planning: "off" })
})

test("resolveBlueprint refuses a pick of an inactive choice or a missing option", () => {
    assertThrows(() => resolveBlueprint(composition, { planning: "off", recorder: "on" }))
    assertThrows(() => resolveBlueprint(composition, { cameras: "three" }))
})
