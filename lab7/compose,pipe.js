
function compose(...fns) {
    return function(value) {
        return fns.reduceRight((acc, fn) => fn(acc), value);
    };
}

function pipe(...fns) {
    return function(value) {
        return fns.reduce((acc, fn) => fn(acc), value);
    };
}


const add2 = x => x + 2;
const multiply3 = x => x * 3;
const square = x => x * x;

const composeResult = compose(square, multiply3, add2);
console.log("Compose:", composeResult(2));


const pipeResult = pipe(add2, multiply3, square);
console.log("Pipe:", pipeResult(2));