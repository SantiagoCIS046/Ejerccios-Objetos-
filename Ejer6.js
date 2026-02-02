let Total = [{}]

while(true){

    let materias = prompt("Ingrese las materias");
    if (materias == "FINAL") break;
    let nota = parseFloat(prompt("Ingrese la nota de cada materia"));

Total[materias]=nota;

if(nota >= 5.0){
    delete Total[materias];
}

}

console.log("Debe repetir ")
console.log(Total)