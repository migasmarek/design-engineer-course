import { expect, test } from "vitest";
import { safeJsonParse } from "./friday.js";

test("safe JSON parser success", () => {
    const json = '{ "a": 1 }';
    expect(safeJsonParse(json)).toEqual(
        { ok: true, value: { a: 1 } }
    )
})

test("safe JSON parser fail", () => {
    const json = 'oops';
    const result = safeJsonParse(json);
    expect(result.ok).toBe(false);
    if (result.ok === false) {
        expect(result.error).toBeInstanceOf(Error);
    }
})