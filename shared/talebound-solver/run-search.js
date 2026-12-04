import { searchSteps, } from "./tetromino-solver.js";
const sliceMs = 8;
const timeoutMs = 10000;
/** Run on Web and WeChat without monopolizing the UI event loop. */
export function runSearch(puzzle, complete) {
    const steps = searchSteps(puzzle);
    const deadline = Date.now() + timeoutMs;
    let timer = setTimeout(tick, 0);
    function tick() {
        const sliceEnd = Date.now() + sliceMs;
        if (Date.now() >= deadline) {
            complete({ status: "timeout" });
            return;
        }
        let outcome;
        try {
            do {
                const next = steps.next();
                if (next.done) {
                    outcome = next.value;
                    break;
                }
            } while (Date.now() < sliceEnd);
        }
        catch {
            outcome = { status: "error" };
        }
        if (outcome)
            complete(outcome);
        else
            timer = setTimeout(tick, 0);
    }
    return () => clearTimeout(timer);
}
