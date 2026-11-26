const analitica =require("./analitica");
const {generarventas}=require("./generador")

const muestra =[100,1000,10000,100000];
const resultados=[];

for (const n of muestra){
    const arrayVentas =generarventas(n);
    const contador1={operacion:0};
    const contador2={operacion:0};
    const contador3={operacion:0}
    const contador4={operacion:0}
    analitica.totalVendidoInstrumentadoISA(arrayVentas,contador1);
}