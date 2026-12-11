function createCounter() {
    let count = 0;

    return function () {
        return count = count + 1;
    }
}


const a = createCounter();
console.log(a()); // 1
console.log(a()); // 2

const b = createCounter();
console.log(b()); // 1



function once(fn) {
    let wasCalled = false;
    let value;
    return function () {
        if (!wasCalled) {
            value = fn();
            wasCalled = true;
            return value;
        } else {
            return value;
        }
    }
}

const init = once(() => {
    console.log("running");
    return 42;
});
console.log(init()); // logs "running", then 42
console.log(init()); // logs only 42



function memoize(fn) {
    const computedValues = new Map();
    return function (n) {
        if (computedValues.has(n)) {
            return computedValues.get(n);
        } else {
            const result = fn(n);
            computedValues.set(n, result);
            return result;
        }
    }
}

const square = (n) => {
    console.log("computing");
    return n * n;
};

const fast = memoize(square);
console.log(fast(4)); // logs "computing", then 16
console.log(fast(4)); // logs only 16
console.log(fast(5)); // logs "computing", then 25