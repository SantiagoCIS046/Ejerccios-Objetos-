function menu() {
    console.log("Menú:");
    console.log("1. Añadir al final");
    console.log("2. Añadir X");
    console.log("3. Tamaño");
    console.log("4. Eliminar el final");
    console.log("5. Eliminar X");
    console.log("6. Contar");
    console.log("7. Listar");
    console.log("8. Salir");
    let opcion = parseInt(prompt("Ingrese una opción (entre 1 y 8):"));
    while (isNaN(opcion) || opcion < 1 || opcion > 8) {
      opcion = parseInt(prompt("Opción inválida. Ingrese una opción entre 1 y 8:"));
    }
    switch (opcion) {
      case 1:
        let numero = parseInt(prompt("Ingrese un entero:"));
        while (isNaN(numero)) {
          numero = parseInt(prompt("Debe ingresar un entero:"));
        }
        lista.push(numero);
        break;
      case 2:
        let numeroX = parseInt(prompt("Ingrese un entero:"));
        while (isNaN(numeroX)) {
          numeroX = parseInt(prompt("Debe ingresar un entero:"));
        }
        let posicion = parseInt(prompt("Ingrese una posición (a partir de 1):"));
        while (isNaN(posicion) || posicion < 1 || posicion > lista.length) {
          posicion = parseInt(prompt("Posición inválida. Ingrese una posición entre 1 y " + lista.length + ":"));
        }
        lista.splice(posicion - 1, 0, numeroX);
        break;
      case 3:
        console.log("Tamaño de la lista:", lista.length);
        break;
      case 4:
        if (lista.length > 0) {
          console.log("Número final:", lista.pop());
        } else {
          console.log("Lista vacía");
        }
        break;
      case 5:
        let posicionX = parseInt(prompt("Ingrese una posición (a partir de 1):"));
        while (isNaN(posicionX) || posicionX < 1 || posicionX > lista.length) {
          posicionX = parseInt(prompt("Posición inválida. Ingrese una posición entre 1 y " + lista.length + ":"));
        }
        lista.splice(posicionX - 1, 1);
        break;
      case 6:
        let numeroContar = parseInt(prompt("Ingrese un entero:"));
        while (isNaN(numeroContar)) {
          numeroContar = parseInt(prompt("Debe ingresar un entero:"));
        }
        let contador = 0;
        for (let i = 0; i < lista.length; i++) {
          if (lista[i] == numeroContar) {
            contador++;
          }
        }
        console.log("El número " + numeroContar + " aparece " + contador + " veces en la lista");
        break;
      case 7:
        console.log("Lista:");
        for (let i = 0; i < lista.length; i++) {
          console.log(lista[i]);
        }
        break;
      case 8:
        console.log("Adiós");
        return;
    }
    menu();
  }
  
  let lista = [];
  menu();