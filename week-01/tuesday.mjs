console.log("------ task 1 ------");
//task 1

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

// console.log("start");
// await sleep(1000);
// console.log("one second later");


console.log("------ task 2 ------");
//task 2

async function retry(fn, attempts) {
    let lastError;
    let waitTime = 100;
    if (attempts < 1) {
        throw new Error("There must be at least 1 attempt");
    }
    for (let i = 0; i < attempts; i++) {
        try {
            const result = await fn();
            return result;
        } catch (error) {
            console.log(error);
            lastError = error;
        }
        if (i < attempts - 1) {
            await sleep(waitTime);
            waitTime = waitTime * 2;
            console.log(`Retrying... (${i + 1}/${attempts})`);
        }
    }
    throw lastError;
}

let calls = 0;
const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error("failed");
    return "ok";
};
console.log(await retry(flaky, 5)); // "ok"
console.log(calls); // 3