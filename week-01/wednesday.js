export function groupBy(items, getKey) {

    return items.reduce(function (groups, item) {
        const key = getKey(item);
        if (groups[key]) {
            groups[key].push(item);
        } else {
            groups[key] = [item];
        }
        return groups;
    }, Object.create(null));
}

export function uniqueBy(items, getKey) {
    const seenKeys = new Set();
    const uniqueItems = [];

    items.forEach(item => {
        const key = getKey(item);
        if (!seenKeys.has(key)) {
            uniqueItems.push(item);
            seenKeys.add(key);
        }
    });
    return uniqueItems;
}

export function deepEqual(a, b) {
    if (a === b) {
        return true;
    }
    if (typeof a !== "object" || a === null) {
        return false
    }
    if (typeof b !== "object" || b === null) {
        return false
    }
    if ((Array.isArray(a) && !Array.isArray(b)) || (Array.isArray(b) && !Array.isArray(a))) {
        return false;
    }
    if (Object.keys(a).length !== Object.keys(b).length) {
        return false
    }
    for (const key of Object.keys(a)) {
        if (deepEqual(a[key], b[key]) === false) {
            return false
        }
    }
    return true
}