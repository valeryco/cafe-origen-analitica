# Bitácora de Análisis - Café Origen

## Diccionario de datos
* **id** (`Number`): Identificador único y secuencial para cada registro de venta.
* **fecha** (`String` - `YYYY-MM-DD`): Fecha exacta en la que se efectuó la transacción comercial.
* **cliente** (`String`): Código alfanumérico que identifica al cliente (ej. C01, C02).
* **producto** (`String`): Nombre del artículo vendido (cafés de origen o accesorios como prensas y molinos).
* **ciudad** (`String`): Ciudad de colombia donde se registra la venta.
* **cantidad** (`Number`): Número de unidades compradas por transacción.
* **precio** (`Number`): Precio unitario del producto expresado en pesos colombianos.

## Casos borde detectados
1. **Inconsistencia de formato en texto (ciudades)**:
   - *Problema*: En el registro 5, la ciudad está escrita como `"medellín"` (en minúscula), mientras que en los demás aparece con la inicial en mayúscula (`"Medellín"`). Si agrupamos por ciudad, esto creará dos categorías separadas por un error tipográfico.
   - *Decisión*: Aplicar una función de normalización (como `.toLowerCase()` o `.trim()`) al limpiar los datos para unificar los nombres.

2. **Cantidad inválida (cero unidades)**:
   - *Problema*: El registro 8 muestra una `cantidad` de `0`. Comercial y lógicamente, una venta registrada no puede tener cero unidades vendidas.
   - *Decisión*: Filtrar y descartar automáticamente los registros con cantidad $\le 0$ durante la fase de transformación.

3. **Mezcla de categorías en el inventario (Productos)**:
   - *Problema*: La columna `producto` combina café empacado (`"Origen Huila 500 g"`) con equipos y herramientas de preparación (`"Prensa francesa"`, `"Molino manual"`). 
   - *Decisión*: En futuras consultas, clasificar los productos por tipo para evitar sesgar los reportes de ventas de café frente a los de accesorios.

## Pseudocódigo

### 1. totalVendido(ventas)
* **Qué recorres:** El arreglo `ventas` completo usando un ciclo `for...of`.
* **Qué condición aplicas:** Verificar que la cantidad sea mayor a 0 (`venta.cantidad > 0`) para evitar registros inválidos.
* **Qué acumulas:** La multiplicación de `cantidad * precio` de cada venta válida.
* **Con qué valor inicias:** Una variable acumuladora en cero (`let acumuladorTotal = 0`).

### 2. unidadesVendidas(ventas)
* **Qué recorres:** El arreglo `ventas` con un ciclo `for...of`.
* **Qué condición aplicas:** Filtrar que la cantidad sea mayor a 0 (`venta.cantidad > 0`).
* **Qué acumulas:** El valor numérico de la propiedad `cantidad` de cada producto vendido.
* **Con qué valor inicias:** Una variable acumuladora en cero (`let totalUnidades = 0`).

### 3. ventaMayor(ventas)
* **Qué recorres:** El arreglo `ventas` con un ciclo `for...of`.
* **Qué condición aplicas:** Evaluar si el valor monetario de la venta actual (`cantidad * precio`) es mayor que el récord registrado hasta el momento.
* **Qué guardas/acumulas:** El objeto completo de la venta que genere más ingresos.
* **Con qué valor inicias:** Iniciamos asumiendo temporalmente que el primer elemento (`ventas[0]`) es el mayor, controlando previamente si el arreglo está vacío (retornando `null`).

### 4. ticketPromedio(ventas)
* **Qué recorres:** El arreglo `ventas` con un ciclo `for...of`.
* **Qué condición aplicas:** Identificar las ventas válidas (`cantidad > 0`).
* **Qué acumulas / cuentas:** Por un lado, acumulas el dinero total de las ventas válidas y, por el otro, utilizas un **contador** que aumente de 1 en 1 por cada transacción válida encontrada.
* **Con qué valor inicias:** Iniciamos la suma en `0` y el contador de transacciones en `0`. (Al final se divide la suma entre el contador, validando que el divisor no sea cero para evitar `NaN`).

### 5. ventasPorCiudad(ventas, ciudadBuscada)
* **Qué recorres:** El arreglo `ventas` con un ciclo `for...of`.
* **Qué condición aplicas:** Normalizar el texto de la ciudad buscada y la del registro usando `.trim().toLowerCase()` para que coincidan sin importar mayúsculas o espacios sobrantes, asegurando además que `cantidad > 0`.
* **Qué acumulas:** La suma del valor monetario (`cantidad * precio`) de las ventas que coincidan con la ciudad.
* **Con qué valor inicias:** Una variable acumuladora en cero (`let totalCiudad = 0`).

## Verificación y Casos de Prueba

Las funciones fueron probadas y validadas con tres escenarios diferentes:
1. **Arreglo Completo**: Las 12 transacciones originales (`totalVendido` arroja $985.000$).
2. **Arreglo de un Solo Elemento**: Evaluando correctamente el comportamiento unitario.
3. **Arreglo Vacío (`[]`)**: Comprobando que no falle ni devuelva `NaN`, retornando `0` o `null` según corresponda.

### Tablas de Traza Manual

#### Traza 1: `totalVendido` (Verificación parcial con 2 elementos)
| Iteración | Elemento actual | Condición (`cantidad > 0`) | Operación acumulador | Valor resultante |
| :--- | :--- | :--- | :--- | :--- |
| Inicial | - | - | `0` | `0` |
| 1 | Venta (`cant: 2, precio: 42000`) | `2 > 0` (Verdadero) | `0 + (2 * 42000)` | `84000` |
| 2 | Venta (`cant: 0, precio: 26000`) | `0 > 0` (Falso) | Se omite | `84000` |

#### Traza 2: `ticketPromedio` (Verificación con 2 ventas válidas)
| Iteración | Venta válida | `sumaTotal` previa | `sumaTotal` nueva | `contadorValidas` |
| :--- | :--- | :--- | :--- | :--- |
| Inicial | - | `0` | `0` | `0` |
| 1 | `1 * 50000 = 50000` | `0` | `50000` | `1` |
| 2 | `2 * 25000 = 50000` | `50000` | `100000` | `2` |
* **Cálculo final:** `100000 / 2 = 50000`.

## Análisis Funcional

### 1. `totalVendidoM(ventas)`
- **¿Qué recorro?:** El arreglo `ventas` completo.
- **¿Qué filtro?:** Descartamos los registros con `cantidad <= 0` (como el caso borde de la venta 8).
- **¿Qué transformo?:** No aplicamos `.map()`; pasamos directamente los objetos filtrados al acumulador.
- **¿Qué acumulo?:** El valor monetario total (`cantidad * precio`) de las ventas válidas.
- **¿Cómo agrupo?:** No agrupa, reduce toda la colección a un único valor numérico total.

### 2. `unidadesVendidasM(ventas)`
- **Qué recorro?:** El arreglo `ventas` completo.
- **Qué filtro?:** Las ventas con `cantidad > 0`.
- **Qué transformo?:** Ninguna transformación previa de datos.
- **Qué acumulo?:** El número entero de unidades compradas (`venta.cantidad`).
- **¿Cómo agrupo?:** No agrupa, reduce la colección a un total global de unidades.

### 3. `ventasPorCiudadM(ventas, ciudadBuscada)`
- **Qué recorro?:** El arreglo `ventas` completo.
- **Qué filtro?:** Las ventas con `cantidad > 0` y cuya ciudad normalizada (`.trim().toLowerCase()`) coincida exactamente con la ciudad buscada.
- **Qué transformo?:** Normalización de texto en la ciudad para evitar errores de mayúsculas o espacios.
- **Qué acumulo?:** El valor monetario de las transacciones que cumplen la condición de la ciudad.
- **¿Cómo agrupo?:** No agrupa por todas las ciudades, sino que filtra y reduce para obtener el total de una ciudad específica.

### 4. `totalPorCiudad(ventas)`
- **Qué recorro?:** El arreglo `ventas` completo.
- **Qué filtro?:** Las ventas con `cantidad > 0`.
- **Qué transformo?:** Normalización de la cadena de texto de la ciudad (aplicando `.trim().toLowerCase()` y capitalizando la primera letra) para evitar duplicados por errores tipográficos.
- **Qué acumulo?:** Un objeto en forma de **diccionario** (`{}`) donde las llaves son las ciudades y los valores son acumulaciones de dinero.
- **¿Cómo agrupo?:** Usando la ciudad normalizada como clave acumuladora del diccionario: `diccionario[ciudad] = (diccionario[ciudad] || 0) + valorVenta(v)`.

### 5. `unidadesPorProducto(ventas)`
- **Qué recorro?:** El arreglo `ventas` completo.
- **Qué filtro?:** Las ventas con `cantidad > 0`.
- **Qué transformo?:** Normalización del nombre del producto usando `.trim()` para limpiar espacios sobrantes.
- **Qué acumulo?:** Un objeto diccionario (`{}`) que suma las unidades correspondientes a cada producto.
- **¿Cómo agrupo?:** Usando el nombre del producto como clave del diccionario: `diccionario[producto] = (diccionario[producto] || 0) + venta.cantidad`.

### 6. `topProductosPorValor(ventas, k)`
- **Qué recorro?:** Primero el arreglo `ventas` para la reducción inicial y posteriormente las entradas del diccionario resultante (`Object.entries`).
- **Qué filtro?:** Las ventas con `cantidad > 0`.
- **Qué transformo?:** Transformamos el objeto diccionario de agrupaciones en un arreglo plano de objetos usando `.map(([producto, total]) => ({ producto, total }))`.
- **Qué acumulo?:** El dinero total generado por cada producto mediante `.reduce()`.
- **¿Cómo agrupo y ordeno?:** Agrupamos por producto en un diccionario de dinero, luego convertimos a arreglo, ordenamos de forma descendente usando `.sort((a, b) => b.total - a.total)` sobre una copia inmutable (`[...]`), y recortamos con `.slice(0, k)`.

## Registro de Depuración (Debugging v0.1)

### Error 1: Duplicidad de ciudades en agrupaciones (ej. "Bogotá" y "Bogotá ")
* **Síntoma:** Al agrupar las ventas por ciudad, la ciudad de Bogotá aparecía listada dos veces de forma independiente, separando sus totales de venta.
* **Entrada que lo produce:** Registros con variaciones de espacios en blanco o minúsculas en la propiedad `ciudad` (ej. `"Bogotá"` vs `" Bogotá "` o `"medellín"`).
* **Hipótesis:** El objeto diccionario usaba directamente el valor crudo del campo `ciudad` como clave, interpretando cadenas con espacios o mayúsculas distintas como llaves únicas en memoria.
* **Prueba realizada:** Impresión por consola (`console.log`) de las claves crudas del diccionario antes de acumular.
* **Causa:** Falta de normalización previa de las cadenas de texto dentro de la función de agrupación (`reduce`).
* **Corrección:** Aplicar una función de limpieza sistemática en el reducer: `const ciudadRaw = venta.ciudad.trim().toLowerCase();` seguida de la capitalización inicial `ciudadRaw.charAt(0).toUpperCase() + ciudadRaw.slice(1);`.

### Error 2: Aparición de `NaN` (Not a Number) al filtrar un día sin ventas
* **Síntoma:** Al calcular indicadores (como el ticket promedio) para fechas donde no existían transacciones, el resultado devuelto era `NaN` en lugar de un valor monetario o numérico en cero.
* **Entrada que lo produce:** Un arreglo filtrado vacío `[]` enviado a funciones de división (suma total dividida entre cantidad de transacciones).
* **Hipótesis:** Se estaba realizando una división matemática (`total / cantidad`) donde la cantidad de transacciones válidas era `0`, resultando en una indeterminación matemática (`0 / 0 = NaN`).
* **Prueba realizada:** Ejecución de pruebas con arreglos vacíos o fechas inexistentes y monitoreo con `console.log` del divisor.
* **Causa:** Ausencia de una guarda condicional (validación de límites) antes de efectuar la división de promedios.
* **Corrección:** Implementación de un operador ternario de seguridad: `const ticketProm = ventasFiltradas.length > 0 ? totalDinero / ventasFiltradas.length : 0;` que intercepta los divisores en cero y retorna `0` de forma controlada.

## predicciones de crecimiento 

si el tamano de entrada n se multiplica por 10 (de 100 a 1.000, de 1.000 a 10.000 y de 10.000 a 100.000):

- totalVendidoInstrumentado: las operaciones deberian multiplicarse aproximadamente por 10, porque el ciclo revisa cada registro una vez.     w
- ventaMayorInstrumentado: las operaciones deberian multiplicarse aproximadamente por 10, ya que visita cada elemento y lo compara contra el maximo actual.
- totalPorCiudadInstrumentado: las operaciones deberian multiplicarse aproximadamente por 10, porque recorre el arreglo una vez y evalua cada venta valida.
- primeraVenta: las operaciones deberian mantenerse iguales (1 operacion), sin importar cuanto crezca n, porque accede directo al primer elemento.

## Analisis de rendimiento de clientesRecurrentes

### Traza manual (n = 5) y formula general

Se utilizaron 5 ventas:

C01, C02, C01, C03, C02.

El algoritmo realizó las siguientes comparaciones:

4 + 3 + 2 + 1 = 10.

Los clientes recurrentes encontrados fueron C01 y C02.

Generalización
Con n ventas, el número de comparaciones entre pares es:

n * (n - 1) / 2.

Esto representa un crecimiento cuadrático O(n²).

total para n = 5: 4 + 3 + 2 + 1 = 10 comparaciones.

### Medicion de tiempos (console.time / console.timeEnd)

#### medicion de tiempos (n = 1.000 a 16.000)

Tamaño del array     |    Tiempo de ejecución
1.000                |       7.747 ms 
2.000                |       13.936 ms
4.000                |       53.310 ms
8.000                |       240.007 ms
16.000               |      966.240 ms

### analisis al duplicar n y relacion con O(n^2)
cuando n se duplica, el tiempo crece aproximadamente por un factor de 4 (en los tramos estables de 2.000 a 8.000 sube cerca de 4.5x y de 8.000 a 16.000 cerca de 3.55x). esto refleja la complejidad cuadratica O(n^2) de los ciclos anidados.

### estimaciones para 100.000 y 1.000.000 de ventas
partiendo de n = 16.000 (918.129 ms):
- 100.000 ventas: factor (100.000 / 16.000)^2 = 39,0625 -> ~35.864 ms (~35,9 segundos). al ser menor a 2 minutos, cumple la condicion para poder probarse.
- 1.000.000 de ventas: factor (1.000.000 / 16.000)^2 = 3.906,25 -> ~3.586.441 ms (~59,8 minutos).

### Costo oculto de includes()
El método includes() busca un elemento dentro del arreglo recurrentes. Para realizar esta búsqueda puede tener que revisar varios elementos. Por lo tanto, además de las comparaciones de los ciclos for, también debemos considerar el costo de buscar clientes repetidos. En el peor caso, estas búsquedas pueden incrementar considerablemente el trabajo realizado por el algoritmo.

### conclusion para la gerente
el reporte de clientes recurrentes se vuelve lento porque revisa el historial comparando cada venta contra todas las demas y, cada vez que encuentra un cliente repetido, vuelve a revisar toda la lista de clientes ya guardados. con pocas ventas casi no se nota, pero cuando el historial crece las revisiones se multiplican de golpe: si se duplica el numero de ventas, el tiempo de espera sube cerca de cuatro veces. para que el reporte cargue rapido con el historial completo, debemos cambiar este metodo por un conteo directo en un solo recorrido en lugar de comparar ventas entre si.

## Comparación de recorridos y complejidad espacial: totalCiudadCadena vs totalCiudadUnaPasada

### Comparación de implementaciones
Se desarrollaron dos funciones para calcular el total vendido por ciudad.

- totalCiudadCadena: utiliza dos métodos map, un filter y un reduce.
- totalCiudadUnaPasada: utiliza un único ciclo for y un acumulador.

Ambas funciones deben devolver el mismo resultado para las mismas ventas y ciudad.

### Recorridos y arreglos creados
Versión encadenada:
Realiza cuatro recorridos completos como máximo.
Crea tres arreglos intermedios.
Su complejidad temporal es O(n).
Su complejidad espacial es O(n).

Versión de una pasada:
Realiza un único recorrido.
No crea arreglos intermedios.
Su complejidad temporal es O(n).
Su complejidad espacial adicional es O(1).

### Análisis temporal
Aunque la versión encadenada realiza cuatro recorridos, su complejidad temporal sigue siendo O(n).
Esto sucede porque Big O elimina las constantes. Por lo tanto, O(4n) se simplifica a O(n).
La versión de una pasada también es O(n), pero realiza menos trabajo al recorrer los datos una sola vez.

### Análisis espacial
La versión encadenada necesita memoria adicional para almacenar los arreglos que generan los métodos map y filter.
La versión de una pasada solamente utiliza variables temporales y un acumulador, por lo que su memoria adicional es constante.

### Clasificación de las funciones del motor
Las funciones que trabajan con acumuladores y variables temporales, sin crear estructuras adicionales proporcionales a las ventas, tienen complejidad espacial O(1).
Las funciones que crean arreglos, agrupaciones o estructuras que almacenan resultados tienen complejidad espacial O(n) en el peor caso.
Se debe prestar especial atención a totalPorCiudad, que utiliza filter, y a topProductosPorValor, que necesita almacenar y ordenar información de los productos.

### Decisión técnica
Se conservará totalCiudadUnaPasada en el motor porque permite obtener el mismo resultado con un solo recorrido y sin crear arreglos intermedios.
Aunque la versión encadenada es más fácil de leer, la versión de una pasada utiliza menos memoria adicional. Esta característica es importante cuando la plataforma procesa grandes cantidades de ventas y cuenta con recursos de memoria limitados.
La decisión prioriza el aprovechamiento de recursos sin cambiar el resultado esperado.

## Optimización: clientes recurrentes con Set y Map

### 1. Entender el problema

**Entrada:** arreglo de ventas con identificadores de clientes.

**Salida:** arreglo de clientes que realizaron más de una compra.

**Restricciones:** no modificar los datos originales y devolver cada cliente recurrente una sola vez.

### 2. Casos de prueba

- Arreglo vacío: devuelve `[]`.
- Una venta: devuelve `[]`.
- Clientes diferentes: devuelve `[]`.
- Un cliente con varias compras: aparece una sola vez en el resultado.
- Varios clientes recurrentes: todos deben aparecer una sola vez.

### 3. Solución inicial: fuerza bruta

La primera implementación compara cada venta con las siguientes mediante dos ciclos anidados.

Además, utiliza `includes()` para comprobar si un cliente recurrente ya fue registrado.

Las comparaciones entre pares tienen complejidad O(n²). En el peor caso, las búsquedas adicionales con `includes()` pueden elevar la complejidad temporal a O(n³).

La memoria adicional es O(n), debido al arreglo de clientes recurrentes.

### 4. Idea de optimización

Se utilizaron las estructuras `Set` y `Map` para evitar búsquedas repetidas.

**Versión Set:**
- `vistos` almacena los clientes que ya aparecieron.
- `recurrentes` almacena los clientes que aparecen más de una vez.
- Cada venta se procesa una sola vez.

Complejidad temporal esperada: O(n).

Complejidad espacial: O(n).

**Versión Map:**
- `comprasPorCliente` cuenta las compras de cada cliente.
- `clientesRecurrentesMap` obtiene los clientes cuya cantidad de compras es mayor que uno.

Complejidad temporal esperada: O(n).

Complejidad espacial: O(n).

### 5. Verificación

Se compararon las tres implementaciones con:
- Las 12 ventas originales del Día 1.
- 5.000 ventas generadas.

Los resultados se ordenaron antes de compararlos para evitar diferencias causadas únicamente por el orden de aparición.

**Resultado de la prueba con los datos del Día 1:**
--- Ventas del Día 1 ---
Original: [ 'C01', 'C02', 'C03' ]
Set: [ 'C01', 'C02', 'C03' ]
Map: [ 'C01', 'C02', 'C03' ]
¿Las tres versiones coinciden? true

**Resultado de la prueba con 5.000 ventas:** 
--- 5.000 ventas generadas ---
Original: [
  'C01',   'C02',   'C03',   'C04',   'C05',   'C06',   'C07',
  'C08',   'C09',   'C10',   'C1000', 'C1001', 'C1002', 'C1003',
  'C1004', 'C1005', 'C1006', 'C1007', 'C1008', 'C1009', 'C101',
  'C1010', 'C1012', 'C1013', 'C1015', 'C1016', 'C1019', 'C102',
  'C1020', 'C1021', 'C1022', 'C1023', 'C1026', 'C1027', 'C1028',
  'C1029', 'C103',  'C1032', 'C1033', 'C1034', 'C1035', 'C1036',
  'C1037', 'C1038', 'C1039', 'C104',  'C1040', 'C1041', 'C1044',
  'C1045', 'C1046', 'C1047', 'C1048', 'C1049', 'C105',  'C1050',
  'C1051', 'C1052', 'C1053', 'C1054', 'C1056', 'C1058', 'C1059',
  'C106',  'C1060', 'C1061', 'C1062', 'C1063', 'C1064', 'C1066',
  'C1067', 'C1068', 'C107',  'C1071', 'C1072', 'C1073', 'C1074',
  'C1076', 'C1078', 'C1079', 'C108',  'C1080', 'C1081', 'C1082',
  'C1083', 'C1085', 'C1086', 'C1087', 'C1089', 'C1090', 'C1091',
  'C1092', 'C1093', 'C1095', 'C1096', 'C1097', 'C11',   'C1100',
  'C1101', 'C1103',
  ... 1223 more items
]
Set: [
  'C01',   'C02',   'C03',   'C04',   'C05',   'C06',   'C07',
  'C08',   'C09',   'C10',   'C1000', 'C1001', 'C1002', 'C1003',
  'C1004', 'C1005', 'C1006', 'C1007', 'C1008', 'C1009', 'C101',
  'C1010', 'C1012', 'C1013', 'C1015', 'C1016', 'C1019', 'C102',
  'C1020', 'C1021', 'C1022', 'C1023', 'C1026', 'C1027', 'C1028',
  'C1029', 'C103',  'C1032', 'C1033', 'C1034', 'C1035', 'C1036',
  'C1037', 'C1038', 'C1039', 'C104',  'C1040', 'C1041', 'C1044',
  'C1045', 'C1046', 'C1047', 'C1048', 'C1049', 'C105',  'C1050',
  'C1051', 'C1052', 'C1053', 'C1054', 'C1056', 'C1058', 'C1059',
  'C106',  'C1060', 'C1061', 'C1062', 'C1063', 'C1064', 'C1066',
  'C1067', 'C1068', 'C107',  'C1071', 'C1072', 'C1073', 'C1074',
  'C1076', 'C1078', 'C1079', 'C108',  'C1080', 'C1081', 'C1082',
  'C1083', 'C1085', 'C1086', 'C1087', 'C1089', 'C1090', 'C1091',
  'C1092', 'C1093', 'C1095', 'C1096', 'C1097', 'C11',   'C1100',
  'C1101', 'C1103',
  ... 1223 more items
]
Map: [
  'C01',   'C02',   'C03',   'C04',   'C05',   'C06',   'C07',
  'C08',   'C09',   'C10',   'C1000', 'C1001', 'C1002', 'C1003',
  'C1004', 'C1005', 'C1006', 'C1007', 'C1008', 'C1009', 'C101',
  'C1010', 'C1012', 'C1013', 'C1015', 'C1016', 'C1019', 'C102',
  'C1020', 'C1021', 'C1022', 'C1023', 'C1026', 'C1027', 'C1028',
  'C1029', 'C103',  'C1032', 'C1033', 'C1034', 'C1035', 'C1036',
  'C1037', 'C1038', 'C1039', 'C104',  'C1040', 'C1041', 'C1044',
  'C1045', 'C1046', 'C1047', 'C1048', 'C1049', 'C105',  'C1050',
  'C1051', 'C1052', 'C1053', 'C1054', 'C1056', 'C1058', 'C1059',
  'C106',  'C1060', 'C1061', 'C1062', 'C1063', 'C1064', 'C1066',
  'C1067', 'C1068', 'C107',  'C1071', 'C1072', 'C1073', 'C1074',
  'C1076', 'C1078', 'C1079', 'C108',  'C1080', 'C1081', 'C1082',
  'C1083', 'C1085', 'C1086', 'C1087', 'C1089', 'C1090', 'C1091',
  'C1092', 'C1093', 'C1095', 'C1096', 'C1097', 'C11',   'C1100',
  'C1101', 'C1103',
  ... 1223 more items
]
¿Las tres versiones coinciden? true
### 6. Mediciones

| Cantidad de ventas | Original (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|
| 1.000 | 2.258 |0.239 |3.952 |
| 10.000 | no ejecutada |1.906| 1.902 |
| 100.000 | No ejecutada |21.333 | 16.343 |

### 7. Intercambio entre tiempo y memoria

La solución original utiliza búsquedas repetidas y comparaciones entre pares, lo que aumenta considerablemente el tiempo de ejecución.

Las soluciones con `Set` y `Map` reducen ese trabajo al procesar las ventas una sola vez y consultar estructuras de búsqueda.

La mejora en tiempo tiene un costo: ambas soluciones necesitan memoria adicional para almacenar clientes y cantidades.

Por lo tanto, se cambia un mayor consumo de memoria, proporcional a la cantidad de clientes, por una reducción importante del tiempo de procesamiento.

### 8. Conclusión

Se propone utilizar la versión con `Set` para identificar clientes recurrentes porque resuelve directamente el problema con un único recorrido y permite mantener separados los clientes vistos y los recurrentes.

La versión con `Map` también resulta útil porque permite conocer cuántas compras realizó cada cliente, información que puede aprovecharse en futuros reportes del marketplace.

La elección definitiva debe respaldarse con las mediciones obtenidas y las necesidades de los reportes.

## Complementos y conteo de frecuencias

### 1. Combinación de productos

Se creó un catálogo de ocho productos con sus respectivos precios.

Se implementaron dos soluciones para encontrar dos productos distintos cuyo precio sumara el valor de una tarjeta regalo.

**Fuerza bruta:**

Se utilizaron dos ciclos anidados para comparar los precios de todos los pares posibles.

Complejidad temporal: O(n²).

Complejidad espacial: O(1).

**Versión optimizada con Map:**

Se almacenaron los precios ya revisados. Para cada producto se calculó el complemento necesario y se consultó si ya estaba registrado en el Map.

Complejidad temporal esperada: O(n).

Complejidad espacial: O(n).

### 2. Pruebas de tarjetas regalo

| Valor | Resultado esperado |
|---:|---|
| $87.000 | Origen Huila 500 g + Origen Sierra 500 g |
| $61.000 | Origen Nariño 250 g + Taza de cerámica |
| $50.000 | Sin combinación (`null`) |

### 3. Traza de la versión optimizada para $87.000

| Paso | Producto actual | Precio | Complemento | ¿Está en el Map? |
|---:|---|---:|---:|---|
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | Sí |

En el tercer paso se encuentra el precio de $42.000, correspondiente a Origen Huila 500 g.

Por lo tanto, se devuelve la combinación de Origen Huila 500 g y Origen Sierra 500 g.

### 4. Producto estrella por ciudad

Se implementó `productoEstrellaPorCiudad(ventas)` mediante Map anidados.

El primer Map organiza la información por ciudad y el segundo cuenta las apariciones de cada producto.

La función devuelve el producto con mayor frecuencia en cada ciudad.

Complejidad temporal esperada: O(n).

Complejidad espacial: O(n).

En caso de empate se conserva el producto que apareció primero en el historial.

### 5. Primer cliente con una sola compra

Se implementó `primerClienteUnico(ventas)` mediante dos recorridos y un Map.

En el primer recorrido se cuenta cuántas compras realizó cada cliente.

En el segundo se revisan las ventas en su orden original y se devuelve el primer cliente cuyo conteo sea igual a uno.

Complejidad temporal esperada: O(n).

Complejidad espacial: O(n).

Si ningún cliente realizó exactamente una compra, la función devuelve `null`.

### 6. Conclusión

Las estructuras Map permiten resolver problemas de búsqueda y conteo sin tener que comparar repetidamente todos los elementos.

En la búsqueda de combinaciones, se reemplazaron las comparaciones de pares por consultas de complementos.

En los reportes comerciales, se utilizaron conteos por clave para identificar los productos más frecuentes y los clientes que realizaron una sola compra.

Estas soluciones ofrecen un crecimiento temporal esperado lineal y utilizan memoria adicional proporcional a la información almacenada.


## Ventana deslizante y dos punteros

### 1. Mejor semana de ventas

Se implementaron dos funciones para encontrar el período de siete días consecutivos con mayor total de ventas.

**Solución por fuerza bruta: `mejorSemanaBruta(dias, k)`**

Utiliza dos ciclos. El primero selecciona el inicio de cada ventana y el segundo suma nuevamente los k días correspondientes.

- Complejidad temporal: O(n × k).
- Complejidad espacial: O(1).

**Solución optimizada: `mejorSemana(dias, k)`**

Utiliza una ventana deslizante. Primero calcula el total de los primeros k días. Después, para avanzar, suma el día que entra y resta el día que sale.

- Complejidad temporal: O(n).
- Complejidad espacial: O(1).

### 2. Traza de las primeras tres ventanas

Se utilizaron los datos de septiembre con k = 7.

**Primera ventana: días 1 al 7**

320 + 410 + 280 + 390 + 510 + 620 + 700 = 3.230.

**Segunda ventana: días 2 al 8**

3.230 + 300 - 320 = 3.210.

**Tercera ventana: días 3 al 9**

3.210 + 290 - 410 = 3.090.

Los valores están expresados en miles de pesos.

### 3. Resultado de septiembre

La mejor semana comienza el día 24 y termina el día 30.

Total: 3.670 miles de pesos ($3.670.000).

### 4. Verificación y mediciones

Se compararon las dos implementaciones con los datos de septiembre y con 100.000 días generados aleatoriamente.

| Conjunto de datos | Resultado coincidente |
|---|---|
| Septiembre, 30 días | [Completar después de ejecutar] |
| 100.000 días generados | [Completar después de ejecutar] |

**Tiempos medidos con 100.000 días:**

- Fuerza bruta: [Completar] ms.
- Ventana deslizante: [Completar] ms.

La comparación permite observar el ahorro de trabajo de la ventana deslizante, que evita volver a sumar los días que permanecen dentro de cada ventana.

### 5. Par de productos más cercano al presupuesto

Se implementó `parMasCercano(precios, presupuesto)` utilizando dos punteros sobre una copia del catálogo ordenada de menor a mayor precio.

El puntero izquierdo comienza en el producto más económico y el derecho en el más costoso.

- Si la suma supera el presupuesto, se mueve el puntero derecho hacia la izquierda.
- Si la suma no supera el presupuesto, se guarda la combinación cuando mejora el resultado y se mueve el puntero izquierdo hacia la derecha.

### 6. Traza para un presupuesto de $100.000

| Paso | Producto izquierdo | Producto derecho | Suma | Acción |
|---:|---|---|---:|---|
| 1 | Filtros (18.000) | Molino (120.000) | 138.000 | Mover derecha |
| 2 | Filtros (18.000) | Prensa (95.000) | 113.000 | Mover derecha |
| 3 | Filtros (18.000) | Huila 1 kg (79.000) | 97.000 | Guardar y mover izquierda |
| 4 | Nariño (26.000) | Huila 1 kg (79.000) | 105.000 | Mover derecha |
| 5 | Nariño (26.000) | Sierra (45.000) | 71.000 | Guardar y mover izquierda |
| 6 | Taza (35.000) | Sierra (45.000) | 80.000 | Guardar y mover izquierda |
| 7 | Huila 500 g (42.000) | Sierra (45.000) | 87.000 | Guardar y mover izquierda |

La mejor combinación encontrada es Filtros de papel x100 y Origen Huila 1 kg, con un total de $97.000.

### 7. Pruebas de presupuesto

| Presupuesto | Resultado esperado |
|---:|---|
| $100.000 | Combinación de $97.000 |
| $140.000 | Combinación de $140.000 |
| $40.000 | Sin combinación posible |

### 8. Complejidad

| Función | Tiempo | Espacio |
|---|---|---|
| `mejorSemanaBruta` | O(n × k) | O(1) |
| `mejorSemana` | O(n) | O(1) |
| `parMasCercano` | O(n log n) | O(n) |

En `parMasCercano`, el recorrido con dos punteros es O(n), pero el ordenamiento previo cuesta O(n log n). Por eso la complejidad total es O(n log n).

### 9. Conclusión

La ventana deslizante permite reutilizar los resultados de una ventana anterior y evitar sumas repetidas. Esto reduce el tiempo de O(n × k) a O(n).

La técnica de dos punteros permite encontrar una pareja de productos adecuada sin comparar todas las combinaciones posibles. Sin embargo, requiere ordenar primero los precios, por lo que su complejidad total es O(n log n).

Ambas técnicas permiten resolver problemas comerciales de forma más eficiente y con un uso controlado de memoria.