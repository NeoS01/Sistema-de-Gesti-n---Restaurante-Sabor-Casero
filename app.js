// ============================================
// SISTEMA DE GESTIÓN - RESTAURANTE SABOR CASERO
// ============================================

// ============================================
// 1. DATOS INICIALES - MENÚ DEL RESTAURANTE
// ============================================

// Arreglos paralelos para almacenar la información del menú
const nombresPlatos = [
    "Ensalada César",
    "Sopa de tomate",
    "Lomo saltado",
    "Pollo a la plancha",
    "Pasta carbonara",
    "Tiramisú",
    "Cheesecake",
    "Jugo natural",
    "Refresco",
    "Agua mineral",
]

const preciosPlatos = [45, 35, 85, 70, 65, 40, 45, 20, 15, 10]

const categoriasPlatos = [
    "Entrada",
    "Entrada",
    "Plato fuerte",
    "Plato fuerte",
    "Plato fuerte",
    "Postre",
    "Postre",
    "Bebida",
    "Bebida",
    "Bebida",
]

// ============================================
// 2. VARIABLES GLOBALES
// ============================================

// Arreglo para almacenar todos los pedidos del día
const pedidosDelDia = []

// Arreglo para contar cuántas veces se ha vendido cada plato
const contadorVentas = new Array(nombresPlatos.length).fill(0)

// Variable para almacenar los ingresos totales del día
let ingresosTotales = 0

// ============================================
// 3. FUNCIONES DE GESTIÓN DEL MENÚ
// ============================================

/**
 * Muestra el menú completo organizado por categorías
 */
function mostrarMenu() {
    // Obtener categorías únicas del menú
    const categoriasUnicas = [...new Set(categoriasPlatos)]

    let menuHTML = '<div class="menu-container">'
    menuHTML += '<h2 style="text-align: center; color: #2c3e50; margin-bottom: 30px;">Menú del Día</h2>'

    // Iterar por cada categoría
    for (const categoria of categoriasUnicas) {
        menuHTML += `<div class="menu-section">`
        menuHTML += `<h3>${categoria.toUpperCase()}S</h3>`
        menuHTML += `<div class="menu-grid">`

        // Mostrar platos de esta categoría
        for (let i = 0; i < nombresPlatos.length; i++) {
            if (categoriasPlatos[i] === categoria) {
                menuHTML += `
                    <div class="menu-item">
                        <div class="menu-item-name">${nombresPlatos[i]}</div>
                        <div class="menu-item-price">Bs. ${preciosPlatos[i]}</div>
                    </div>
                `
            }
        }

        menuHTML += `</div></div>`
    }

    menuHTML += "</div>"

    return menuHTML
}

/**
 * Muestra el menú completo en el área de contenido
 */
function mostrarMenuCompleto() {
    const contenido = document.getElementById("contenido")
    contenido.innerHTML = mostrarMenu()
}

/**
 * Busca un plato por nombre y retorna su información
 * @param {string} nombre - Nombre del plato a buscar
 * @returns {object|null} - Objeto con información del plato o null si no existe
 */
function buscarPlato(nombre) {
    // Convertir a minúsculas para búsqueda insensible a mayúsculas
    const nombreBusqueda = nombre.toLowerCase().trim()

    // Buscar el plato en el arreglo
    for (let i = 0; i < nombresPlatos.length; i++) {
        if (nombresPlatos[i].toLowerCase() === nombreBusqueda) {
            return {
                nombre: nombresPlatos[i],
                precio: preciosPlatos[i],
                categoria: categoriasPlatos[i],
                indice: i,
            }
        }
    }

    // Retornar null si no se encuentra
    return null
}

/**
 * Muestra el formulario para buscar un plato
 */
function mostrarFormularioBusqueda() {
    const modalBody = document.getElementById("modal-body")
    modalBody.innerHTML = `
        <h2>Buscar Plato</h2>
        <div class="form-group">
            <label for="nombreBuscar">Nombre del plato:</label>
            <input type="text" id="nombreBuscar" placeholder="Ej: Lomo saltado">
        </div>
        <div class="form-actions">
            <button class="btn btn-primary" onclick="ejecutarBusqueda()">Buscar</button>
            <button class="btn btn-secondary" onclick="cerrarModal()">Cancelar</button>
        </div>
        <div id="resultadoBusqueda"></div>
    `

    document.getElementById("modal").style.display = "block"
}

/**
 * Ejecuta la búsqueda de un plato
 */
function ejecutarBusqueda() {
    const nombre = document.getElementById("nombreBuscar").value
    const resultado = document.getElementById("resultadoBusqueda")

    // Validar que se ingresó un nombre
    if (!nombre.trim()) {
        resultado.innerHTML = '<div class="alert alert-error">Por favor ingresa el nombre de un plato</div>'
        return
    }

    const plato = buscarPlato(nombre)

    if (plato) {
        resultado.innerHTML = `
            <div class="alert alert-success">
                <h3>Plato encontrado</h3>
                <p><strong>Nombre:</strong> ${plato.nombre}</p>
                <p><strong>Precio:</strong> Bs. ${plato.precio}</p>
                <p><strong>Categoría:</strong> ${plato.categoria}</p>
            </div>
        `
    } else {
        resultado.innerHTML = '<div class="alert alert-error">Plato no encontrado en el menú</div>'
    }
}

/**
 * Agrega un nuevo plato al menú
 * @param {string} nombre - Nombre del plato
 * @param {number} precio - Precio del plato
 * @param {string} categoria - Categoría del plato
 * @returns {boolean} - true si se agregó correctamente, false si ya existe
 */
function agregarNuevoPlato(nombre, precio, categoria) {
    // Validar que el plato no exista ya
    if (buscarPlato(nombre) !== null) {
        return false
    }

    // Agregar el plato a los arreglos paralelos
    nombresPlatos.push(nombre)
    preciosPlatos.push(precio)
    categoriasPlatos.push(categoria)

    // Agregar un contador de ventas para el nuevo plato
    contadorVentas.push(0)

    return true
}

/**
 * Muestra el formulario para agregar un nuevo plato
 */
function mostrarFormularioAgregar() {
    const modalBody = document.getElementById("modal-body")
    modalBody.innerHTML = `
        <h2>Agregar Nuevo Plato</h2>
        <div class="form-group">
            <label for="nombreNuevo">Nombre del plato:</label>
            <input type="text" id="nombreNuevo" placeholder="Ej: Arroz con pollo">
        </div>
        <div class="form-group">
            <label for="precioNuevo">Precio (Bs.):</label>
            <input type="number" id="precioNuevo" min="1" placeholder="Ej: 50">
        </div>
        <div class="form-group">
            <label for="categoriaNueva">Categoría:</label>
            <select id="categoriaNueva">
                <option value="Entrada">Entrada</option>
                <option value="Plato fuerte">Plato fuerte</option>
                <option value="Postre">Postre</option>
                <option value="Bebida">Bebida</option>
            </select>
        </div>
        <div class="form-actions">
            <button class="btn btn-success" onclick="ejecutarAgregarPlato()">Agregar</button>
            <button class="btn btn-secondary" onclick="cerrarModal()">Cancelar</button>
        </div>
        <div id="resultadoAgregar"></div>
    `

    document.getElementById("modal").style.display = "block"
}

/**
 * Ejecuta la acción de agregar un nuevo plato
 */
function ejecutarAgregarPlato() {
    const nombre = document.getElementById("nombreNuevo").value
    const precio = Number.parseFloat(document.getElementById("precioNuevo").value)
    const categoria = document.getElementById("categoriaNueva").value
    const resultado = document.getElementById("resultadoAgregar")

    // Validaciones
    if (!nombre.trim()) {
        resultado.innerHTML = '<div class="alert alert-error">Por favor ingresa el nombre del plato</div>'
        return
    }

    if (isNaN(precio) || precio <= 0) {
        resultado.innerHTML = '<div class="alert alert-error">Por favor ingresa un precio válido</div>'
        return
    }

    // Intentar agregar el plato
    if (agregarNuevoPlato(nombre, precio, categoria)) {
        resultado.innerHTML = `
            <div class="alert alert-success">
                Plato "${nombre}" agregado exitosamente al menú
            </div>
        `

        // Limpiar formulario
        document.getElementById("nombreNuevo").value = ""
        document.getElementById("precioNuevo").value = ""
    } else {
        resultado.innerHTML = '<div class="alert alert-error">Este plato ya existe en el menú</div>'
    }
}

// ============================================
// 4. FUNCIONES DE PROCESAMIENTO DE PEDIDOS
// ============================================

/**
 * Valida que un número de mesa sea válido
 * @param {number} numeroMesa - Número de mesa a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validarNumeroMesa(numeroMesa) {
    return numeroMesa >= 1 && numeroMesa <= 20
}

/**
 * Valida que una cantidad sea válida
 * @param {number} cantidad - Cantidad a validar
 * @returns {boolean} - true si es válida, false si no
 */
function validarCantidad(cantidad) {
    return !isNaN(cantidad) && cantidad > 0 && Number.isInteger(cantidad)
}

/**
 * Toma un pedido de una mesa
 * @param {number} numeroMesa - Número de mesa
 * @param {array} platosOrdenados - Arreglo con nombres de platos
 * @param {array} cantidades - Arreglo con cantidades de cada plato
 * @returns {object|null} - Objeto con información del pedido o null si hay error
 */
function tomarPedido(numeroMesa, platosOrdenados, cantidades) {
    // Validar número de mesa
    if (!validarNumeroMesa(numeroMesa)) {
        alert("Error: El número de mesa debe estar entre 1 y 20")
        return null
    }

    // Validar que haya platos ordenados
    if (platosOrdenados.length === 0) {
        alert("Error: Debe ordenar al menos un plato")
        return null
    }

    // Validar que las cantidades coincidan con los platos
    if (platosOrdenados.length !== cantidades.length) {
        alert("Error: La cantidad de platos no coincide con las cantidades especificadas")
        return null
    }

    let subtotal = 0
    const detallesPedido = []

    // Procesar cada plato del pedido
    for (let i = 0; i < platosOrdenados.length; i++) {
        const nombrePlato = platosOrdenados[i]
        const cantidad = cantidades[i]

        // Validar cantidad
        if (!validarCantidad(cantidad)) {
            alert(`Error: La cantidad para "${nombrePlato}" debe ser un número entero positivo`)
            return null
        }

        // Buscar el plato en el menú
        const plato = buscarPlato(nombrePlato)

        if (plato === null) {
            alert(`Error: El plato "${nombrePlato}" no existe en el menú`)
            return null
        }

        // Calcular precio total del plato
        const precioTotal = plato.precio * cantidad
        subtotal += precioTotal

        // Agregar al detalle del pedido
        detallesPedido.push({
            nombre: plato.nombre,
            precio: plato.precio,
            cantidad: cantidad,
            total: precioTotal,
            indice: plato.indice,
        })

        // Actualizar contador de ventas
        contadorVentas[plato.indice] += cantidad
    }

    // Crear objeto de pedido
    const pedido = {
        numeroMesa: numeroMesa,
        detalles: detallesPedido,
        subtotal: subtotal,
        fecha: new Date(),
    }

    return pedido
}

/**
 * Calcula el total del pedido aplicando descuentos
 * @param {number} subtotal - Subtotal del pedido
 * @param {boolean} esClienteFrecuente - Si es cliente frecuente
 * @param {number} cantidadPersonas - Cantidad de personas en la mesa
 * @returns {object} - Objeto con información del cálculo
 */
function calcularTotal(subtotal, esClienteFrecuente, cantidadPersonas) {
    let descuentoTotal = 0
    const descuentos = []

    // Aplicar descuento por cliente frecuente (10%)
    if (esClienteFrecuente) {
        const descuentoCliente = subtotal * 0.1
        descuentoTotal += descuentoCliente
        descuentos.push({
            tipo: "Cliente frecuente",
            porcentaje: 10,
            monto: descuentoCliente,
        })
    }

    // Aplicar descuento por grupo grande (15%)
    if (cantidadPersonas >= 5) {
        const descuentoGrupo = subtotal * 0.15
        descuentoTotal += descuentoGrupo
        descuentos.push({
            tipo: "Grupo de 5+ personas",
            porcentaje: 15,
            monto: descuentoGrupo,
        })
    }

    // Calcular subtotal con descuentos
    const subtotalConDescuento = subtotal - descuentoTotal

    // Calcular propina sugerida (10% del subtotal con descuento)
    const propinaSugerida = subtotalConDescuento * 0.1

    // Calcular total final
    const totalFinal = subtotalConDescuento + propinaSugerida

    return {
        subtotal: subtotal,
        descuentos: descuentos,
        descuentoTotal: descuentoTotal,
        subtotalConDescuento: subtotalConDescuento,
        propinaSugerida: propinaSugerida,
        totalFinal: totalFinal,
        esClienteFrecuente: esClienteFrecuente,
        cantidadPersonas: cantidadPersonas,
    }
}

/**
 * Genera un ticket detallado del pedido
 * @param {number} numeroMesa - Número de mesa
 * @param {object} pedido - Objeto con detalles del pedido
 * @param {object} calculo - Objeto con cálculos del total
 * @returns {string} - HTML del ticket
 */
function generarTicket(numeroMesa, pedido, calculo) {
    let ticketHTML = `
        <div class="ticket">
            <div class="ticket-header">
                <h3>RESTAURANTE SABOR CASERO</h3>
                <p>TICKET - MESA #${numeroMesa}</p>
                <p>${new Date().toLocaleString("es-ES")}</p>
            </div>
            <div class="ticket-body">
    `

    // Agregar detalles de cada plato
    for (const detalle of pedido.detalles) {
        ticketHTML += `
            <div class="ticket-item">
                <span>${detalle.nombre} x${detalle.cantidad}</span>
                <span>Bs. ${detalle.total.toFixed(2)}</span>
            </div>
        `
    }

    // Agregar subtotal
    ticketHTML += `
        <div class="ticket-item" style="margin-top: 15px; border-top: 2px solid #2c3e50; padding-top: 10px;">
            <span><strong>Subtotal</strong></span>
            <span><strong>Bs. ${calculo.subtotal.toFixed(2)}</strong></span>
        </div>
    `

    // Agregar descuentos si existen
    if (calculo.descuentos.length > 0) {
        for (const descuento of calculo.descuentos) {
            ticketHTML += `
                <div class="ticket-item ticket-discount">
                    <span>${descuento.tipo} (${descuento.porcentaje}%)</span>
                    <span>-Bs. ${descuento.monto.toFixed(2)}</span>
                </div>
            `
        }

        ticketHTML += `
            <div class="ticket-item">
                <span><strong>Subtotal con descuento</strong></span>
                <span><strong>Bs. ${calculo.subtotalConDescuento.toFixed(2)}</strong></span>
            </div>
        `
    }

    // Agregar propina
    ticketHTML += `
        <div class="ticket-item">
            <span>Propina sugerida (10%)</span>
            <span>Bs. ${calculo.propinaSugerida.toFixed(2)}</span>
        </div>
    `

    // Agregar total final
    ticketHTML += `
        <div class="ticket-total">
            <span>TOTAL A PAGAR</span>
            <span>Bs. ${calculo.totalFinal.toFixed(2)}</span>
        </div>
    `

    ticketHTML += `
            </div>
            <div style="text-align: center; margin-top: 20px; padding-top: 15px; border-top: 2px dashed #7f8c8d;">
                <p>Gracias por su visita</p>
            </div>
        </div>
    `

    return ticketHTML
}

/**
 * Muestra el formulario para tomar un nuevo pedido
 */
function mostrarFormularioPedido() {
    const modalBody = document.getElementById("modal-body")

    // Crear opciones de platos
    let opcionesPlatos = ""
    for (let i = 0; i < nombresPlatos.length; i++) {
        opcionesPlatos += `<option value="${i}">${nombresPlatos[i]} - Bs. ${preciosPlatos[i]}</option>`
    }

    modalBody.innerHTML = `
        <h2>Nuevo Pedido</h2>
        <div class="form-group">
            <label for="numeroMesaPedido">Número de mesa (1-20):</label>
            <input type="number" id="numeroMesaPedido" min="1" max="20" placeholder="Ej: 5">
        </div>
        <div class="form-group">
            <label for="cantidadPersonas">Cantidad de personas:</label>
            <input type="number" id="cantidadPersonas" min="1" placeholder="Ej: 4">
        </div>
        <div class="form-group">
            <label>
                <input type="checkbox" id="clienteFrecuente">
                Cliente frecuente (10% descuento)
            </label>
        </div>
        <div class="form-group">
            <h3>Platos del pedido</h3>
            <div id="platosSeleccionados"></div>
            <button class="btn btn-info" onclick="agregarPlatoAlPedido()">Agregar Plato</button>
        </div>
        <div class="form-actions">
            <button class="btn btn-success" onclick="procesarPedido()">Procesar Pedido</button>
            <button class="btn btn-secondary" onclick="cerrarModal()">Cancelar</button>
        </div>
        <div id="resultadoPedido"></div>
    `

    document.getElementById("modal").style.display = "block"
}

/**
 * Agrega un campo para seleccionar un plato en el formulario de pedido
 */
function agregarPlatoAlPedido() {
    const container = document.getElementById("platosSeleccionados")
    const index = container.children.length

    let opcionesPlatos = ""
    for (let i = 0; i < nombresPlatos.length; i++) {
        opcionesPlatos += `<option value="${i}">${nombresPlatos[i]} - Bs. ${preciosPlatos[i]}</option>`
    }

    const platoHTML = `
        <div class="pedido-item" id="plato-${index}">
            <select class="plato-select">
                ${opcionesPlatos}
            </select>
            <input type="number" class="cantidad-input" min="1" value="1" placeholder="Cant.">
            <button class="btn btn-danger" onclick="eliminarPlatoDelPedido(${index})">Eliminar</button>
        </div>
    `

    container.innerHTML += platoHTML
}

/**
 * Elimina un plato del formulario de pedido
 * @param {number} index - Índice del plato a eliminar
 */
function eliminarPlatoDelPedido(index) {
    const elemento = document.getElementById(`plato-${index}`)
    if (elemento) {
        elemento.remove()
    }
}

/**
 * Procesa el pedido ingresado en el formulario
 */
function procesarPedido() {
    const numeroMesa = Number.parseInt(document.getElementById("numeroMesaPedido").value)
    const cantidadPersonas = Number.parseInt(document.getElementById("cantidadPersonas").value)
    const esClienteFrecuente = document.getElementById("clienteFrecuente").checked
    const resultado = document.getElementById("resultadoPedido")

    // Validar número de mesa
    if (!validarNumeroMesa(numeroMesa)) {
        resultado.innerHTML = '<div class="alert alert-error">El número de mesa debe estar entre 1 y 20</div>'
        return
    }

    // Validar cantidad de personas
    if (isNaN(cantidadPersonas) || cantidadPersonas < 1) {
        resultado.innerHTML = '<div class="alert alert-error">Ingresa una cantidad válida de personas</div>'
        return
    }

    // Obtener platos seleccionados
    const platosSelects = document.querySelectorAll(".plato-select")
    const cantidadesInputs = document.querySelectorAll(".cantidad-input")

    if (platosSelects.length === 0) {
        resultado.innerHTML = '<div class="alert alert-error">Debes agregar al menos un plato al pedido</div>'
        return
    }

    const platosOrdenados = []
    const cantidades = []

    for (let i = 0; i < platosSelects.length; i++) {
        const indice = Number.parseInt(platosSelects[i].value)
        const cantidad = Number.parseInt(cantidadesInputs[i].value)

        platosOrdenados.push(nombresPlatos[indice])
        cantidades.push(cantidad)
    }

    // Tomar el pedido
    const pedido = tomarPedido(numeroMesa, platosOrdenados, cantidades)

    if (pedido === null) {
        return
    }

    // Calcular total
    const calculo = calcularTotal(pedido.subtotal, esClienteFrecuente, cantidadPersonas)

    // Agregar información adicional al pedido
    pedido.calculo = calculo

    // Guardar pedido en el arreglo de pedidos del día
    pedidosDelDia.push(pedido)

    // Actualizar ingresos totales
    ingresosTotales += calculo.totalFinal

    // Generar y mostrar ticket
    const ticket = generarTicket(numeroMesa, pedido, calculo)
    resultado.innerHTML = `
        <div class="alert alert-success">Pedido procesado exitosamente</div>
        ${ticket}
    `
}

// ============================================
// 5. FUNCIONES DE REPORTES Y ESTADÍSTICAS
// ============================================

/**
 * Encuentra el plato más vendido del día
 * @returns {object|null} - Objeto con información del plato más vendido
 */
function platoMasVendido() {
    // Validar que haya ventas
    if (pedidosDelDia.length === 0) {
        return null
    }

    let maxVentas = 0
    let indiceMasVendido = -1

    // Buscar el plato con más ventas
    for (let i = 0; i < contadorVentas.length; i++) {
        if (contadorVentas[i] > maxVentas) {
            maxVentas = contadorVentas[i]
            indiceMasVendido = i
        }
    }

    // Si no hay ventas
    if (indiceMasVendido === -1 || maxVentas === 0) {
        return null
    }

    return {
        nombre: nombresPlatos[indiceMasVendido],
        cantidad: maxVentas,
        precio: preciosPlatos[indiceMasVendido],
    }
}

/**
 * Calcula los ingresos totales del día
 * @returns {number} - Total de ingresos
 */
function calcularIngresosDelDia() {
    return ingresosTotales
}

/**
 * Encuentra los platos que no se vendieron
 * @returns {array} - Arreglo con nombres de platos no vendidos
 */
function platosNoVendidos() {
    const noVendidos = []

    for (let i = 0; i < contadorVentas.length; i++) {
        if (contadorVentas[i] === 0) {
            noVendidos.push(nombresPlatos[i])
        }
    }

    return noVendidos
}

/**
 * Calcula el promedio de gasto por mesa
 * @returns {number} - Promedio de gasto por mesa
 */
function promedioGastoPorMesa() {
    // Validar que haya pedidos
    if (pedidosDelDia.length === 0) {
        return 0
    }

    return ingresosTotales / pedidosDelDia.length
}

/**
 * Genera y muestra el reporte completo del día
 */
function generarReporteDelDia() {
    const contenido = document.getElementById("contenido")

    let reporteHTML = '<div class="report-container">'
    reporteHTML += '<h2 style="text-align: center; color: #2c3e50; margin-bottom: 30px;">Reporte del Día</h2>'

    // Sección de resumen general
    reporteHTML += '<div class="report-section">'
    reporteHTML += "<h3>Resumen General</h3>"
    reporteHTML += `
        <div class="report-item">
            <span>Total de mesas atendidas:</span>
            <span class="report-value">${pedidosDelDia.length}</span>
        </div>
        <div class="report-item">
            <span>Ingresos totales del día:</span>
            <span class="report-value">Bs. ${calcularIngresosDelDia().toFixed(2)}</span>
        </div>
        <div class="report-item">
            <span>Promedio por mesa:</span>
            <span class="report-value">Bs. ${promedioGastoPorMesa().toFixed(2)}</span>
        </div>
    `
    reporteHTML += "</div>"

    // Sección de plato más vendido
    const masVendido = platoMasVendido()
    reporteHTML += '<div class="report-section">'
    reporteHTML += "<h3>Plato Más Vendido</h3>"

    if (masVendido) {
        reporteHTML += `
            <div class="report-item">
                <span>${masVendido.nombre}</span>
                <span class="report-value">${masVendido.cantidad} unidades</span>
            </div>
        `
    } else {
        reporteHTML += "<p>No hay ventas registradas</p>"
    }
    reporteHTML += "</div>"

    // Sección de platos no vendidos
    const noVendidos = platosNoVendidos()
    reporteHTML += '<div class="report-section">'
    reporteHTML += "<h3>Platos Sin Venta</h3>"

    if (noVendidos.length > 0) {
        for (const plato of noVendidos) {
            reporteHTML += `
                <div class="report-item">
                    <span>${plato}</span>
                    <span class="report-value">0 unidades</span>
                </div>
            `
        }
    } else {
        reporteHTML += "<p>Todos los platos tuvieron al menos una venta</p>"
    }
    reporteHTML += "</div>"

    // Sección de ventas por categoría
    reporteHTML += '<div class="report-section">'
    reporteHTML += "<h3>Ventas por Categoría</h3>"

    const categoriasUnicas = [...new Set(categoriasPlatos)]
    for (const categoria of categoriasUnicas) {
        let totalCategoria = 0

        for (let i = 0; i < categoriasPlatos.length; i++) {
            if (categoriasPlatos[i] === categoria) {
                totalCategoria += contadorVentas[i]
            }
        }

        reporteHTML += `
            <div class="report-item">
                <span>${categoria}</span>
                <span class="report-value">${totalCategoria} unidades</span>
            </div>
        `
    }
    reporteHTML += "</div>"

    // Lista de todos los pedidos
    if (pedidosDelDia.length > 0) {
        reporteHTML += '<div class="report-section">'
        reporteHTML += "<h3>Detalle de Pedidos</h3>"

        for (let i = 0; i < pedidosDelDia.length; i++) {
            const pedido = pedidosDelDia[i]
            const calculo = pedido.calculo

            reporteHTML += `<div class="pedido-item">`
            reporteHTML += `<h4>Mesa #${pedido.numeroMesa}</h4>`

            // Badges de información
            if (calculo.esClienteFrecuente) {
                reporteHTML += `<span class="badge badge-success">Cliente Frecuente</span>`
            }
            if (calculo.cantidadPersonas >= 5) {
                reporteHTML += `<span class="badge badge-info">Grupo Grande</span>`
            }

            reporteHTML += `<p><strong>Total:</strong> Bs. ${calculo.totalFinal.toFixed(2)}</p>`
            reporteHTML += `</div>`
        }

        reporteHTML += "</div>"
    }

    reporteHTML += "</div>"

    contenido.innerHTML = reporteHTML
}

// ============================================
// 6. FUNCIONES DE INTERFAZ
// ============================================

/**
 * Cierra el modal
 */
function cerrarModal() {
    document.getElementById("modal").style.display = "none"
}

/**
 * Cierra el modal al hacer clic fuera de él
 */
window.onclick = (event) => {
    const modal = document.getElementById("modal")
    if (event.target === modal) {
        modal.style.display = "none"
    }
}

// ============================================
// 7. PROGRAMA PRINCIPAL - DEMOSTRACIÓN
// ============================================

/**
 * Función para ejecutar una demostración completa del sistema
 */
function ejecutarDemostracion() {
    console.log("=".repeat(50))
    console.log("SISTEMA DE GESTIÓN - RESTAURANTE SABOR CASERO")
    console.log("=".repeat(50))
    console.log("")

    // 1. Mostrar menú completo
    console.log("--- MENÚ DEL DÍA ---")
    console.log("")

    const categoriasUnicas = [...new Set(categoriasPlatos)]
    for (const categoria of categoriasUnicas) {
        console.log(`${categoria.toUpperCase()}S:`)
        for (let i = 0; i < nombresPlatos.length; i++) {
            if (categoriasPlatos[i] === categoria) {
                console.log(`  ${nombresPlatos[i]} - Bs. ${preciosPlatos[i]}`)
            }
        }
        console.log("")
    }

    // 2. Agregar un nuevo plato
    console.log("--- AGREGANDO NUEVO PLATO ---")
    const platoAgregado = agregarNuevoPlato("Arroz con pollo", 60, "Plato fuerte")
    if (platoAgregado) {
        console.log('Plato "Arroz con pollo" agregado exitosamente')
    }
    console.log("")

    // 3. Buscar un plato
    console.log("--- BUSCANDO PLATO ---")
    const platoEncontrado = buscarPlato("Lomo saltado")
    if (platoEncontrado) {
        console.log(`Plato encontrado: ${platoEncontrado.nombre}`)
        console.log(`Precio: Bs. ${platoEncontrado.precio}`)
        console.log(`Categoría: ${platoEncontrado.categoria}`)
    }
    console.log("")

    // 4. Procesar pedidos de ejemplo
    console.log("--- PROCESANDO PEDIDOS ---")
    console.log("")

    // Pedido 1: Cliente frecuente
    console.log("Pedido 1: Mesa 3 - Cliente frecuente")
    const pedido1 = tomarPedido(3, ["Ensalada César", "Lomo saltado", "Jugo natural"], [2, 1, 2])
    if (pedido1) {
        const calculo1 = calcularTotal(pedido1.subtotal, true, 2)
        pedido1.calculo = calculo1
        pedidosDelDia.push(pedido1)
        ingresosTotales += calculo1.totalFinal
        console.log(`Subtotal: Bs. ${calculo1.subtotal.toFixed(2)}`)
        console.log(`Descuento: Bs. ${calculo1.descuentoTotal.toFixed(2)}`)
        console.log(`Total: Bs. ${calculo1.totalFinal.toFixed(2)}`)
    }
    console.log("")

    // Pedido 2: Grupo grande
    console.log("Pedido 2: Mesa 7 - Grupo de 6 personas")
    const pedido2 = tomarPedido(7, ["Pollo a la plancha", "Pasta carbonara", "Refresco"], [3, 3, 6])
    if (pedido2) {
        const calculo2 = calcularTotal(pedido2.subtotal, false, 6)
        pedido2.calculo = calculo2
        pedidosDelDia.push(pedido2)
        ingresosTotales += calculo2.totalFinal
        console.log(`Subtotal: Bs. ${calculo2.subtotal.toFixed(2)}`)
        console.log(`Descuento: Bs. ${calculo2.descuentoTotal.toFixed(2)}`)
        console.log(`Total: Bs. ${calculo2.totalFinal.toFixed(2)}`)
    }
    console.log("")

    // Pedido 3: Cliente frecuente Y grupo grande
    console.log("Pedido 3: Mesa 12 - Cliente frecuente y grupo de 8 personas")
    const pedido3 = tomarPedido(12, ["Sopa de tomate", "Lomo saltado", "Tiramisú", "Agua mineral"], [4, 4, 4, 8])
    if (pedido3) {
        const calculo3 = calcularTotal(pedido3.subtotal, true, 8)
        pedido3.calculo = calculo3
        pedidosDelDia.push(pedido3)
        ingresosTotales += calculo3.totalFinal
        console.log(`Subtotal: Bs. ${calculo3.subtotal.toFixed(2)}`)
        console.log(`Descuento: Bs. ${calculo3.descuentoTotal.toFixed(2)}`)
        console.log(`Total: Bs. ${calculo3.totalFinal.toFixed(2)}`)
    }
    console.log("")

    // Pedido 4: Normal
    console.log("Pedido 4: Mesa 5 - Pedido normal")
    const pedido4 = tomarPedido(5, ["Pasta carbonara", "Cheesecake", "Jugo natural"], [1, 1, 1])
    if (pedido4) {
        const calculo4 = calcularTotal(pedido4.subtotal, false, 2)
        pedido4.calculo = calculo4
        pedidosDelDia.push(pedido4)
        ingresosTotales += calculo4.totalFinal
        console.log(`Subtotal: Bs. ${calculo4.subtotal.toFixed(2)}`)
        console.log(`Descuento: Bs. ${calculo4.descuentoTotal.toFixed(2)}`)
        console.log(`Total: Bs. ${calculo4.totalFinal.toFixed(2)}`)
    }
    console.log("")

    // 5. Mostrar reportes
    console.log("--- REPORTE DEL DÍA ---")
    console.log("")
    console.log(`Total de mesas atendidas: ${pedidosDelDia.length}`)
    console.log(`Ingresos totales: Bs. ${calcularIngresosDelDia().toFixed(2)}`)
    console.log(`Promedio por mesa: Bs. ${promedioGastoPorMesa().toFixed(2)}`)
    console.log("")

    const masVendido = platoMasVendido()
    if (masVendido) {
        console.log(`Plato más vendido: ${masVendido.nombre} (${masVendido.cantidad} unidades)`)
    }
    console.log("")

    const noVendidos = platosNoVendidos()
    if (noVendidos.length > 0) {
        console.log("Platos sin venta:")
        for (const plato of noVendidos) {
            console.log(`  - ${plato}`)
        }
    } else {
        console.log("Todos los platos tuvieron al menos una venta")
    }
    console.log("")

    console.log("=".repeat(50))
    console.log("DEMOSTRACIÓN COMPLETADA")
    console.log("=".repeat(50))
}

// Ejecutar demostración automáticamente al cargar la página
window.addEventListener("load", () => {
    console.log("Sistema cargado. Ejecutando demostración...")
    console.log("")
    ejecutarDemostracion()
    console.log("")
    console.log("Usa la interfaz web para interactuar con el sistema.")
})
