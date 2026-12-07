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

    return items.reduce<Record<string, Type[]>>(function (groups, item,) {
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