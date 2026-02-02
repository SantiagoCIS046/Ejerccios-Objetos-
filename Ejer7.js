//Suma diagonal de matriz

let numeros = [
  [1, 2, 3], 
  [4, 5, 6],
  [7, 8, 3]
];

let acomulador = 0
for (let i = 0; i < numeros.length; i++) {

  acomulador += numeros[i][i]
}
console.log(acomulador);

