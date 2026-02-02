
let cesta = {};


while (true) {
  let articulo = prompt("Ingrese el artículo: ");
  let precio = parseFloat(prompt("Ingrese el precio del artículo: "));

  cesta[articulo] = precio;

  let respuesta = prompt("¿Desea agregar otro artículo? (s/n): ");
  if (respuesta.toLowerCase() !== "s") {
    break;
  }
}

console.log("Lista de la compra:");
for (let articulo in cesta) {
  console.log(`${articulo}: $${cesta[articulo].toFixed(2)}`);
}

let costeTotal = Object.values(cesta).reduce((a, b) => a + b, 0);
console.log(`Coste total: $${costeTotal.toFixed(2)}`);