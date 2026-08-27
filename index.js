function saludar({ nombre, idioma = "es" } = {}) {
  if (!nombre) return "Hola, desconocido!";
  return idioma === "en" ? `Hello, ${nombre}!` : `Hola, ${nombre}!`;
}

function despedir(nombre) {
  return `Chao, ${nombre || "desconocido"}!`;
}

console.log(saludar("estudiante"));
console.log(despedir("estudiante"));