
function multiply(a, b) {
    return a * b;
}


const z = function (a, b) {
    return a * b;
};


const arrowMultiply = (a, b) => a * b;

console.log("Function Declaration Result:", multiply(4, 5));
console.log("Function Expression Result:", z(3, 5));
console.log("Arrow Function Result:", arrowMultiply(6, 7));
