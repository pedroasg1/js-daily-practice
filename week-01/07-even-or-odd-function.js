/*
Convierte el ejercicio del Día 1 o Día 3 en una función reutilizable 
(por ejemplo, function isEvenOrOdd(number)) y llámala 3 veces con 
distintos valores.
*/

function isEvenOrOdd(num){
    if(num % 2 === 0){
        console.log("It's even");
    } else {
        console.log("It's odd");
    }
}

isEvenOrOdd(19);
isEvenOrOdd(6);
isEvenOrOdd(67);