// task 1

function createCounter(): () => number {
    let count = 1;

    return function () {
        return count++
    };
}

// let a = createCounter();
// console.log(a());
// console.log(a());

// let b = createCounter();
// console.log(b());

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
}

// console.log("start");
// await sleep(1000);
// console.log("one second later");

// task 2

type Review =
    | { status: "pending" }
    | { status: "changes_requested"; comment: string }
    | { status: "approved"; approvedAt: Date }
    | { status: "rejected"; reason: string };

function describeReview(review: Review): string {
    switch (review.status) {
        case "pending": {
            return "Waiting for review";
        }
        case "changes_requested": {
            return "Changes requested: " + review.comment;
        }
        case "approved": {
            return "Approved on: " + review.approvedAt.toLocaleString();
        }
        case "rejected": {
            return "Rejected because of: " + review.reason;
        }
        default: {
            const _exhaustiveCheck: never = review;
            return _exhaustiveCheck;
        }
    }
}

console.log(describeReview({ status: "pending" }));
console.log(describeReview({ status: "changes_requested", comment: "make the logo bigger" }));
console.log(describeReview({ status: "approved", approvedAt: new Date() }));
console.log(describeReview({ status: "rejected", reason: "it was not good enough." }));