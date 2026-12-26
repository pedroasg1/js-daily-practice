/*
Usa un bucle for para imprimir los números del 1 al 10 en consola, 
y luego intenta imprimir solo los números pares del 2 al 20.
*/

for(let i = 1; i <= 10; i++){
    console.log(i);
}

console.log(" ");
console.log("Even Numbers");

for(let i = 1; i <= 20; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}