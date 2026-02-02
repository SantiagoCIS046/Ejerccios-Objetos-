//Precio de Frutas..
let frutas = {
    platano: 1.35, manzana: 0.80, pera: 0.85, naranja: 0.70
};
let fruta = prompt("Escriba la fruta que desee: ");
let kilos = prompt("Escriba cuantos kilos de desea: ");

if (frutas[fruta]) {
    console.log(`El precio de ${kilos} kilos de ${fruta} es ${frutas[fruta]* kilos}..`);
} else {
    console.log(`Lo siento esa ${fruta} no se encuentra`);
} 