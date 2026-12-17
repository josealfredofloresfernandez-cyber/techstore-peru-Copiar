const productos = [

{ id: 1, nombre:"Laptop Lenovo", precio:"S/ 3499", imagen:"img/laptop-lenovo.jpg" },

{ id: 2, nombre:"Laptop HP", precio:"S/ 3199", imagen:"img/laptop-hp.jpg" },

{ id: 3, nombre:"Laptop ASUS", precio:"S/ 3599", imagen:"img/laptop-asus.jpg" },

{ id: 4, nombre:"Celular Samsung", precio:"S/ 1999", imagen:"img/celular-samsung.jpg" },

{ id: 5, nombre:"iPhone 15", precio:"S/ 4299", imagen:"img/iphone15.jpg" },

{ id: 6, nombre:"Mouse Gamer", precio:"S/ 120", imagen:"img/mouse-gamer.jpg" },

{ id: 7, nombre:"Teclado Mecánico", precio:"S/ 180", imagen:"img/teclado-mecanico.jpg" },

{ id: 8, nombre:"Monitor Samsung", precio:"S/ 899", imagen:"img/monitor-samsung.jpg" },

{ id: 9, nombre:"SSD Kingston", precio:"S/ 250", imagen:"img/ssd-kingston.jpg" },

{ id: 10, nombre:"Audífonos Gamer", precio:"S/ 199", imagen:"img/audifonos.jpg" },

{ id: 11, nombre:"Impresora Epson", precio:"S/ 799", imagen:"img/impresora-epson.jpg" },

{ id: 12, nombre:"Webcam Logitech", precio:"S/ 220", imagen:"https://picsum.photos/400/300?random=40" }

];

let contenedor = document.getElementById("productos");

productos.forEach(producto=>{

contenedor.innerHTML += `

<div class="col-md-3 mb-4">

<div class="card h-100 shadow position-relative">

${producto.oferta ? `
<span class="badge bg-danger position-absolute m-2">
OFERTA
</span>` : ""}

<img src="${producto.imagen}" class="card-img-top">

<div class="card-body text-center">

<h5>${producto.nombre}</h5>

<h4 class="text-primary">${producto.precio}</h4>

<button
class="btn btn-success w-100"
onclick="agregarCarrito('${producto.nombre}','${producto.precio}')">

<i class="fas fa-cart-plus"></i>

Agregar al carrito

</button>

</div>

</div>
s
</div>

`;

});
function agregarCarrito(nombre, precio){

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Buscar el producto en el catálogo
    let producto = productos.find(p => p.nombre === nombre);

    carrito.push({
        id: producto.id,
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarContador();

    alert(nombre + " agregado al carrito.");

}
function actualizarContador(){

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    document.getElementById("contadorCarrito").textContent = carrito.length;

}

actualizarContador();
function buscarProductos(){

    let texto = document.getElementById("buscar").value.toLowerCase();

    let tarjetas = document.querySelectorAll("#productos .col-md-3");

    tarjetas.forEach(tarjeta=>{

        let nombre = tarjeta.querySelector("h5").textContent.toLowerCase();

        if(nombre.includes(texto)){

            tarjeta.style.display="block";

        }else{

            tarjeta.style.display="none";

        }

    });

}