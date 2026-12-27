/*
Elige un número (ej. el 7) y usa un bucle for para imprimir 
su tabla de multiplicar del 1 al 10 ("7 x 1 = 7", etc.).
*/

let num = 4;

for(let i = 1; i <= 10; i++){
    let result = num * i;
    console.log(`${num} x ${i} = ${result}`);
}