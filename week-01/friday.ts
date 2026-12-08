type Person = {
    name: string,
    city: string,
}

const people: Person[] = [
    { name: "Ana", city: "Prague" },
    { name: "Ben", city: "Brno" },
    { name: "Eva", city: "Prague" },
];

export function groupBy<Type>(items: Type[], getKey: (item: Type) => string): Record<string, Type[]> {

    return items.reduce<Record<string, Type[]>>(function (groups, item) {
        const key = getKey(item);
        if (groups[key]) {
            groups[key].push(item);
        } else {
            groups[key] = [item];
        }
        return groups;
    }, Object.create(null));
}

const byCity = groupBy(people, (p) => p.city);


/**
 * 
1.  Write safeJsonParse so it takes a string and returns Result<unknown>.
2.  Call JSON.parse inside it. On success return the first shape. If it throws, return the second.
3.  Write two tests in friday.test.ts, one per row of the table.
• Done when both tests pass and calling it with bad input does not crash the program.
 */


type Result<T, E = Error> =
    | { ok: true; value: T }
    | { ok: false; error: E };

export function safeJsonParse(input: string): Result<unknown> {
    try {
        return { ok: true, value: JSON.parse(input) }
    } catch (error) {
        if (error instanceof Error) {
            return { ok: false, error: error }
        } else {
            let newError: Error = new Error();
            return { ok: false, error: newError }
        }
    }
}

console.log(safeJsonParse('{"a":1}'));
console.log(safeJsonParse("oops"));