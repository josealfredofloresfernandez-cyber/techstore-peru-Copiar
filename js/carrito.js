
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let lista = document.getElementById("listaCarrito");

let total = 0;

function mostrarCarrito() {

    lista.innerHTML = "";
    total = 0;

    if (carrito.length === 0) {

        lista.innerHTML = `
            <div class="alert alert-warning text-center">
                El carrito está vacío.
            </div>
        `;

        return;
    }

    carrito.forEach((producto, index) => {

        let precio = parseFloat(
            String(producto.precio).replace(/[^\d.-]/g, "")
        ) || 0;

        total += precio;

        lista.innerHTML += `

        <div class="card mb-3 shadow">

            <div class="card-body d-flex justify-content-between align-items-center">

                <div>
                    <h5>${producto.nombre}</h5>
                    <h6>${producto.precio}</h6>
                </div>

                <button class="btn btn-danger"
                    onclick="eliminarProducto(${index})">
                    Eliminar
                </button>

            </div>

        </div>

        `;

    });

    lista.innerHTML += `

    <div class="card mt-4">

        <div class="card-body text-center">

            <h3>Total: S/ ${total.toFixed(2)}</h3>

            <button class="btn btn-success mt-3"
                onclick="finalizarCompra()">
                Finalizar Compra
            </button>

            <button class="btn btn-secondary mt-3 ms-2"
                onclick="vaciarCarrito()">
                Vaciar Carrito
            </button>

        </div>

    </div>

    `;

}

function eliminarProducto(index) {

    carrito.splice(index, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

}

function vaciarCarrito() {

    localStorage.removeItem("carrito");

    carrito = [];

    mostrarCarrito();

}

function finalizarCompra() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío.");

        return;

    }

    localStorage.setItem("totalCompra", total.toFixed(2));

    window.location.href = "pago.html";

}

mostrarCarrito();
