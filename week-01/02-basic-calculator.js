/*
Declara dos números y una variable operation (ej. "add", "subtract", "multiply", "divide"). 
Usa if/else o switch para mostrar el resultado en consola.
*/

let num1 = 10;
let num2 = 0;
let operation = "divide";

if(operation === "add"){
    console.log(num1 + num2);
} else if(operation === "subtract"){
    console.log(num1 - num2);
} else if(operation === "multiply"){
    console.log(num1 * num2);
} else if(operation === "divide"){
    if(num2 === 0){
        console.log("No se puede dividir por cero.");
    } else {
        console.log(num1 / num2);
    }
} else {
    console.log("Error");
}