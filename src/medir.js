const analitica =require("./analitica");
const generarVentas=require("./generador")

const muestra =[100,1000,10000,100000];
const resultados=[];

for (const n of muestra){
    const arrayVentas =generarVentas(n);
    const contadorTotal={operaciones:0};
    const contadorMayor={operaciones:0};
    const contadorCiudad={operaciones:0};
    const contadorPrimera={operaciones:0};
    analitica.totalVendidoInstrumentado(arrayVentas,contadorTotal);
    analitica.ventaMayorInstrumentado(arrayVentas,contadorMayor);
    analitica.totalPorCiudadInstrumentado(arrayVentas,contadorCiudad);
    analitica.primeraVentaInstrumentado(arrayVentas,contadorPrimera);

    resultados.push({
        n,
        totalVendido:contadorTotal.operaciones,
        ventaMayor:contadorMayor.operaciones,
        totalPorCiudad:contadorCiudad.operaciones,
        primeraVenta:contadorPrimera.operaciones,
    })
}

console.log("Muestra de ventas generadas:");
console.table(generarVentas(10).slice(0, 5));

console.log("Medición de operaciones por tamaño de muestra:");
console.table(resultados);