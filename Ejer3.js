//Información Personal..
let persona = {};

persona.nombre = prompt("Ingrese su nombre");
persona.edad = parseInt(prompt("Ingrese su edad"));
persona.direccion = prompt("Ingrese su dirección");
persona.telefono = prompt("Ingrese su teléfono");

console.log(`${persona.nombre} tiene ${persona.edad} años, vive en ${persona.direccion}, su número de telefono es ${persona.telefono}.`);
