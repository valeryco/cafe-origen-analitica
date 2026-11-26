const generarVentas = require("./generador");
const { totalCiudadCadena, totalCiudadUnaPasada } = require("./analitica");

const ventas10k = generarVentas(10000);
const ciudadPrueba = "Medellín";

const resultadoCadena = totalCiudadCadena(ventas10k, ciudadPrueba);
const resultadoUnaPasada = totalCiudadUnaPasada(ventas10k, ciudadPrueba);

console.log("Total cadena (10.000 ventas):", resultadoCadena);
console.log("Total una pasada (10.000 ventas):", resultadoUnaPasada);
console.log("¿Coinciden exactamente?:", resultadoCadena === resultadoUnaPasada);