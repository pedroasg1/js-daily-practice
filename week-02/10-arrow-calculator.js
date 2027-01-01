/*
Reescribe las operaciones de tu calculadora del Día 2 usando 
arrow functions (const add = (a, b) => a + b;)
*/

const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b === 0 ? "Error: Cannot divide by zero" : a / b)
};

console.log(calculator.divide(10, 0));