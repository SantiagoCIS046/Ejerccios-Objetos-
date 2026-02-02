//Divisas..
let divisas = {
    Euro:"€", Dollar:"$", Yen:"¥"
};

let divisa = prompt("Ingrese una divisa");
if (divisas[divisa]) {
    console.log(`El simbolo de ${divisa} es ${divisas[divisa]}`);
} else {
    console.log(`Lo siento esa ${divisa} no se encuentra`)
}
