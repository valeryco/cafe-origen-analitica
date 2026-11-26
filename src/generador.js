const catalogo = [
    { producto:"Origen Huila 500g", precio:42000},
    { producto:"Origen Nariño 250g", precio:26000},
    { producto:"Origen Sierra 500g", precio:45000},
    { producto:"Prensa francesa", precio:95000},
    { producto:"Molino manual", precio:120000},
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function azarEntre(min,max){
    return Math.floor(Math.random()*(max-min+1))+min;
}

function generarVentas(n){
    const ventas =[];
    const maxCliente=Math.max(1,Math.floor(n/3));
    for (let i=1; i<=n; i++){
        const item =catalogo[azarEntre(0,catalogo.length-1)];
        const ciudad=ciudades[azarEntre(0,ciudades.length-1)];
        const idCliente=azarEntre(1,maxCliente);
        const dia=String(azarEntre(1,30)).padStart(2,"0");//fecha como string, padstart para que si no tiene dos digitos lo llene al inicio con 0, por ejemplo si es 8, lo llene 08
        const mes=String(azarEntre(1,12)).padStart(2,"0");

        ventas.push({
            id:i,
            fecha:`2026-${mes}-${dia}`,
            cliente:`C${String(idCliente).padStart(2,"0")}`,
            producto:item.producto,
            ciudad:ciudad,
            cantidad:azarEntre(1,5),
            precio:item.precio
        });
    }
    return ventas;
}
//module.exports; sirve para exportar funciones, variables, objetos o cualquier otro elemento de un archivo JavaScript para poder utilizarlos desde otro archivo.
module.exports = generarVentas;