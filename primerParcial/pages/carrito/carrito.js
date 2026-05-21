function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito")

    if(carritoGuardado != null){
        carrito = JSON.parse(carritoGuardado)
    }
}

function cargarProductosCarrito() {
    let tabla = document.getElementById("tabla-carrito");
    const contenedorCarrito = document.querySelector("#contenedor-tabla")

    if (carrito.length === 0 ){
        contenedorCarrito.innerHTML = 
        `<p>Valor final a pagar: $0</p>`
    } else {
        contenedorCarrito.innerHTML = " ";
        carrito.forEach(p => {
            const totalUnitario = carrito.reduce((acumulador, p) => acumulador + (p.precio * p.cantidad), 0);
            contenedorCarrito.innerHTML +=`
            <table id="tabla-carrito">
                <tr class="fila-header-carrito">
                    <td class="celda-header-tabla-carrito">Nombre del producto ${p.nombre}</td>
                    <td class="celda-header-tabla-carrito">Cantidad ${p.cantidad}</td>
                    <td class="celda-header-tabla-carrito">Precio unitario ${p.totalUnitario}</td>
                </tr>
            </table>`
        })
    }
}

function limpiarCarrito() {
    carrito = []
    cantidadTotal = 0
    guardarEnStorage();
}
