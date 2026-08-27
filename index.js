function saludar({nombre, idioma}) {
    if (!nombre)
  return `Hola, desconocido!`;
}

function despedir(nombre) {
    if (!nombre)
  return `Adios, desconocido!`;
}
console.log(saludar("estudiante"));