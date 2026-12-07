import { expect, test } from "vitest";
import { groupBy, uniqueBy, deepEqual } from "./wednesday.js";

test("groups people by city", () => {
    const people = [
        { name: "Ana", city: "Prague" },
        { name: "Ben", city: "Brno" },
        { name: "Eva", city: "Prague" },
    ];
    expect(groupBy(people, (p) => p.city)).toEqual({
        Prague: [
            { name: "Ana", city: "Prague" },
            { name: "Eva", city: "Prague" },
        ],
        Brno: [{ name: "Ben", city: "Brno" }],
    });
});

test("handles keys that exist on Object.prototype", () => {
    const people = [
        { name: "Cos", city: "constructor" },
        { name: "Tom", city: "toString" },
    ];
    expect(groupBy(people, (p) => p.city)).toEqual({
        constructor: [{ name: "Cos", city: "constructor" }],
        toString: [{ name: "Tom", city: "toString" }],
    });
});

test("keeps the first item for each key", () => {
    const people = [
        { name: "Ana", city: "Prague" },
        { name: "Ben", city: "Brno" },
        { name: "Eva", city: "Prague" },
    ];
    expect(uniqueBy(people, (p) => p.city)).toEqual([
        { name: "Ana", city: "Prague" },
        { name: "Ben", city: "Brno" },
    ]);
});

test.each([
    [1, 1, true],
    [{ a: [1, 2] }, { a: [1, 2] }, true],
    [{ a: [1, 2] }, { a: [2, 1] }, false],
    [[1, 2], [1, 2], true],
    [{ a: 1 }, { a: 1, b: 2 }, false],
    [[1, 2], [2, 1], false],
    [null, null, true],
    [null, {}, false],
    [[1], { 0: 1 }, false],
    [{ a: { b: { c: [1, { d: 2 }] } } }, { a: { b: { c: [1, { d: 3 }] } } }, false],
])("deepEqual(%o, %o) is %o", (x, y, expected) => {
    expect(deepEqual(x, y)).toBe(expected);
});
