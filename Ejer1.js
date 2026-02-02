//Pizzarra de Castigo..
let pizzarra= {};

while (true) {
    let nombre = prompt("¿Quien habla?");
    if (nombre === "0") {
        break;
    }
    if (pizzarra[nombre]) {
        pizzarra[nombre]++;
    } else {
        pizzarra[nombre] = 1;
    }
}

console.log("Alumnos que han hablado:");
for (let nombre in pizzarra) {
    console.log(`${nombre}: ${pizzarra[nombre]}`);
}

