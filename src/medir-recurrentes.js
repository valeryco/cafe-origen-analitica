//importamos el generador de ventas
const generarVentas=require("./generador")
//importamos la función clientesRecurrentes desde analitica.js
const {clientesRecurrentes}=require("./analitica")

//definir los tamaños duplicados a probar
const muestra=[1000,2000,4000,8000,16000];
// creamos el arreglo vacio donde se guardara cada fila de la tabla
const tabla = [];

//recorre cada tamaño de entrada n
for (const n of muestra){
    //genera un arreglo nuevo con n ventas aleatorias
    const ventas= generarVentas(n);
    //define una etiqueta unica para medir el tiempo de esa muestra
    const etiqueta=`clientesRecurrentes n=${n}`;
    // marca el inicio en nanosegundos para calcular la duracion de la tabla
    const inicio = process.hrtime.bigint();

    //inicia el cronometro en consola
    console.time(etiqueta);
    //ejecueta la función a medir
    clientesRecurrentes(ventas);
    //detiene el cronometro e imprime el tiempo trasncurrido
    console.timeEnd(etiqueta);

    // marca el fin y convierte de nanosegundos a milisegundos
    const fin = process.hrtime.bigint();
    const ms = Number(fin - inicio) / 1e6;

    // agrega el resultado del tamano actual a la tabla
  tabla.push({
    n,
    tiempo_ms: Number(ms.toFixed(3))
  });
}

// imprime la tabla comparativa en consola
console.table(tabla);

