console.log("------ task 1 ------");
//task 1
function createCounter() {
    let count = 1;

    return function () {
        return count++
    };
}

let a = createCounter();
console.log(a());
console.log(a());

let b = createCounter();
console.log(b());

console.log("------ task 2 ------");

//task2

function once(fn) {
    let wasCalled = false;
    let value;

    return function () {
        if (!wasCalled) {
            wasCalled = true;
            value = fn();
        }
        return value;
    }
}

const init = once(() => {
    console.log("running");
    return 42;
});
console.log(init()); // logs "running", then 42
console.log(init()); // logs only 42


console.log("------ task 3 ------");

//task3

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