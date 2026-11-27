// mini reto 2
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let Total = 0; 
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
        Total += valorVenta(venta);
    }
}
    return Total;
}

function unidadesVendidas(ventas) {
    let totalUnidades = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
        totalUnidades += venta.cantidad;
    }
}

    return totalUnidades;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null; // Caso borde: Si el arreglo está vacío, devolvemos null para que no falle.
    }

    let mayor = ventas[0]; 
    let maxValor = valorVenta(mayor);

    for (const venta of ventas) {
        const valorActual = valorVenta(venta);

        if (valorActual > maxValor) {
        maxValor = valorActual;
        mayor = venta; 
    }
}

return mayor;
}

function ticketPromedio(ventas) {
    let sumaTotal = 0;
    let ventasValidas = 0; // Patrón Contador

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
        sumaTotal += valorVenta(venta);
        ventasValidas++; // Incrementamos el contador en 1 por cada venta válida
    }
}

  // Caso borde crítico: Si no hay ventas válidas, evitar división por cero (que da NaN)
    if (ventasValidas === 0) {
        return 0;
    }

return sumaTotal / ventasValidas;
}

function ventasPorCiudad(ventas, ciudadBuscada) {
    let totalCiudad = 0;
  // Normalizamos el parámetro de entrada: quitamos espacios y pasamos a minúsculas
    const ciudadLimpia = ciudadBuscada.trim().toLowerCase();

    for (const venta of ventas) {
    // Normalizamos también la ciudad que viene en cada objeto de los datos
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadLimpia && venta.cantidad > 0) {
        totalCiudad += valorVenta(venta);
    }
}

return totalCiudad;
}

function primeraVenta(ventas, contador) {
    contador.operaciones += 1; // comparación ventas.length === 0
    if (ventas.length === 0) {
        return null;
    }

    contador.operaciones += 1; // acceso directo al primer elemento
    return ventas[0];
}

//mini reto 3

//total vendido con filter y reduce
function totalVendidoM(ventas) {
    return ventas
    .filter(venta => venta.cantidad > 0) // Filtramos ventas con cantidad > 0
    .reduce((acumulador, venta) => acumulador + valorVenta(venta), 0); // Sumamos los valores de las ventas filtradas
}

//unidades vendidas con filter y reduce
function unidadesVendidasM(ventas) {
    return ventas
    .filter(venta => venta.cantidad > 0) // Filtramos ventas con cantidad > 0
    .reduce((acumulador, venta) => acumulador + venta.cantidad, 0); // Sumamos las cantidades de las ventas filtradas
}

//venta por ciudad con filter y reduce
function ventasPorCiudadM(ventas, ciudadBuscada) {
    const ciudadLimpia = ciudadBuscada.trim().toLowerCase();

    return ventas
        .filter(venta => venta.ciudad.trim().toLowerCase() === ciudadLimpia && venta.cantidad > 0)
        .reduce((acumulador, venta) => acumulador + valorVenta(venta), 0);
}

//total por ciudad con diccionario
function totalPorCiudad(ventas) {
    return ventas
    .filter(venta => venta.cantidad > 0) // Filtramos ventas con cantidad > 0
    .reduce((diccionario, venta) => {
        const ciudadRaw = venta.ciudad.trim().toLowerCase(); // Normalizamos la ciudad para evitar problemas de mayúsculas/minúsculas y espacios duplicados
        const ciudad = ciudadRaw.charAt(0).toUpperCase() + ciudadRaw.slice(1); // Capitalizamos la primera letra de la ciudad

        diccionario[ciudad] = (diccionario[ciudad] || 0) + valorVenta(venta); // Sumamos el valor de la venta a la ciudad correspondiente, si la ciudad no existe en el diccionario, la inicializamos en 0 y luego sumamos el valor de la venta.
        return diccionario;
    }, {});// Inicializamos el diccionario como un objeto vacío
}

//unidades por producto
function unidadesPorProducto(ventas) {
    return ventas
    .filter(venta => venta.cantidad > 0) // Filtramos ventas con cantidad > 0
    .reduce((diccionario, venta) => {
        const producto = venta.producto.trim(); // Normalizamos el nombre del producto para evitar problemas de espacios duplicados

        diccionario[producto] = (diccionario[producto] || 0) + venta.cantidad; // Sumamos la cantidad de la venta al producto correspondiente
        return diccionario;
    }, {});// Inicializamos el diccionario como un objeto vacío
}
//top k productos por valor generado
function topProductosPorValor(ventas, k) {
    const dineroPorProducto = ventas
    .filter(venta => venta.cantidad > 0) // Filtramos ventas con cantidad > 0
    .reduce((diccionario, venta) => {
        const producto = venta.producto.trim(); // Normalizamos el nombre del producto para evitar problemas de espacios duplicados

        diccionario[producto] = (diccionario[producto] || 0) + valorVenta(venta); // Sumamos el valor de la venta al producto correspondiente
        return diccionario;
    }, {});// Inicializamos el diccionario como un objeto vacío


//convertimos el diccionario en un arreglo de objetos
const listaProductos = Object.entries(dineroPorProducto).map(([producto, total]) => ({ producto, total }));

// Ordenamos los productos de mayor a menor usando el operador de propagacion [...]
return [...listaProductos].sort((a, b) => b.total - a.total).slice(0, k); // Devolvemos los primeros k productos
}


//ventas del día
function ventasDelDia(ventas, fechaBuscada) {
    const ventasFiltradas = ventas.filter(v => v.fecha === fechaBuscada && v.cantidad > 0);
    
    const totalDinero = ventasFiltradas.reduce((acc, v) => acc + valorVenta(v), 0);
    const totalUnidades = ventasFiltradas.reduce((acc, v) => acc + v.cantidad, 0);
    
    // Si no hay ventas, el ticket promedio debe retornar 0 en lugar de NaN
    const ticketProm = ventasFiltradas.length > 0 ? totalDinero / ventasFiltradas.length : 0;

    return {
        fecha: fechaBuscada,
        transacciones: ventasFiltradas.length,
        totalDinero,
        totalUnidades,
        ticketPromedio: ticketProm
    };
}   

//dia 2


function totalVendidoInstrumentado(ventas, contador) { // visita cada venta del arreglo y suma 1 al contador en cada visita y en cada comparacion de cantidad
    let total = 0;
    for (const venta of ventas) {
        contador.operaciones +=1; //visita un elemento del arreglo

        contador.operaciones +=1; //comparacion venta.cantidad>0
        if (venta.cantidad > 0){
            total += venta.cantidad * venta.precio;
        }
    }
    return total;
}

function ventaMayorInstrumentado(ventas, contador){
    contador.operaciones +=1;//comparación ventas.lenght ===0
    if (ventas.length===0){
        return null;
    }
    
    let mayor = ventas[0];
    let maxValor=mayor.cantidad * mayor.precio;

    for (const venta of ventas) {
        contador.operaciones += 1;//visita un elemento del arreglo
        const valorActual=venta.cantidad*venta.precio;
        contador.operaciones+=1//comparación valorActual>maxValor
        if (valorActual > maxValor){
            maxValor = valorActual;
            mayor = venta
        }
    }
    return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador){
    const acumulado ={};

    for (const venta of ventas){
        contador.operaciones +=1; //visita un elemento del arreglo

        contador.operaciones +=1;//comparación venta.cantidad>0
        if (venta.cantidad > 0){
            const limpia = venta.ciudad.trim().toLowerCase();
            const ciudad = limpia.charAt(0).toUpperCase() + limpia.slice(1);

            contador.operaciones +=1;//comparación para verificar si la ciudad ya existe
            if (!acumulado[ciudad]){
                acumulado[ciudad]=0;
            }
            acumulado[ciudad] += venta.cantidad * venta.precio;
        }   
    }
    return acumulado;
}

function primeraVentaInstrumentado(ventas,contador){
    contador.operaciones +=1; //comparación ventas.legth ===0
    if (ventas.length===0){
        return null;
    }
    contador.operaciones +=1;//lectura del primer elemento
    return ventas[0];
}

// identifica clientes que realizaron mas de una compra usando ciclos anidados
function clientesRecurrentes(ventas) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
}
// Identifica clientes recurrentes utilizando Set
function clientesRecurrentesSet(ventas) {
    // Guarda los clientes que ya hemos encontrado
    const vistos = new Set();

    // Guarda los clientes que aparecen más de una vez
    const recurrentes = new Set();

    // Recorremos las ventas una sola vez
    for (const venta of ventas) {
        const cliente = venta.cliente;

        // Si el cliente ya estaba en vistos, es recurrente
        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            // Si es la primera vez, lo guardamos
            vistos.add(cliente);
        }
    }

    // Convertimos el Set en un arreglo para devolver el resultado
    return [...recurrentes];
}

// Cuenta cuántas compras realizó cada cliente
function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        // Obtenemos la cantidad de compras que tiene el cliente
        const cantidadActual = compras.get(cliente) || 0;

        // Guardamos la cantidad actualizada
        compras.set(cliente, cantidadActual + 1);
    }

    return compras;
}

// Obtiene los clientes que realizaron más de una compra
function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

// Versión 1: utiliza métodos encadenados
function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    const ventasNormalizadas = ventas.map(venta => ({
        ...venta,
        ciudad: venta.ciudad.trim().toLowerCase()
    }));

    const ventasFiltradas = ventasNormalizadas.filter(
        venta => venta.ciudad === ciudadBuscada
    );

    const valores = ventasFiltradas.map(venta => valorVenta(venta));

    const total = valores.reduce(
        (acumulado, valor) => acumulado + valor,
        0
    );

    return total;
}


// Versión 2: utiliza un solo ciclo
function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (let i = 0; i < ventas.length; i++) {
        const ciudadActual = ventas[i].ciudad.trim().toLowerCase();

        if (ciudadActual === ciudadBuscada) {
            total += valorVenta(ventas[i]);
        }
    }

    return total;
}

/////////////////////////////////////////////////////////////
// Exportamos las funciones para que puedan ser utilizadas en otros archivos
module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoInstrumentado,
    ventaMayorInstrumentado,
    totalPorCiudadInstrumentado,
    primeraVentaInstrumentado,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap
    
};