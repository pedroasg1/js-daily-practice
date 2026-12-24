/*
Crea dos variables (nombre y hora) y usa un if/else para imprimir en consola "Buenos días, [nombre]" 
si la hora es menor a 12, "Buenas tardes" si es menor a 19, o "Buenas noches" si es mayor.
*/

let userName = "Pedro";
let hour = 15;

if (hour < 12) {
  console.log(`Good morning, ${userName}`);
} else if (hour < 19) {
  console.log(`Good afternoon, ${userName}`);
} else {
  console.log(`Good evening, ${userName}`);
}