function saludar({nombre, idioma}) {
    if (!nombre) {
        return 'Hola, desconocido!';
    }
  return `Hola, ${nombre}, tu idioma es: ${idioma}!`;
}

function despedir(nombre){
     return `Adiós, ${nombre}!`;
}

console.log(saludar("estudiante"));