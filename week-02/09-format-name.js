/*
Toma un string sucio (ej. "  pEdRo   sAnChEz  ") y 
usa métodos de string (.trim(), .toLowerCase(), .toUpperCase(), etc.) 
para devolverlo limpio.
*/

let userName = "  pEdRo   sAnChEz  ";

let cleanName = userName.trim().toLowerCase().replace(/\s+/g, " ");

let words = cleanName.split(" ");

for(let i = 0; i < words.length; i++){
    let word = words[i];
    words[i] = word[0].toUpperCase() + word.slice(1);
}

let finalUserName = words.join(" ");

console.log(finalUserName);