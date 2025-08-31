let productos = [
    { 
        nombre: "Alfajores",
        precio: 1200,
        descripcion: "Alfajores rellenos con manjar y cubiertos en chocolate",
        imagen: "assets/img/Otros/Alfajores.jpg"
    },
    {
        nombre: "Alfajores de Chocolate",
        precio: 1400,
        descripcion: "Alfajores bañados en chocolate bitter",
        imagen: "assets/img/Otros/alfajoreschocolate.jpg"
    },
    {
        nombre: "Chilenitos",
        precio: 800,
        descripcion: "Tradicionales galletas rellenas con manjar",
        imagen: "assets/img/Otros/chilenitos.jpg"
    },
    {
        nombre: "Empanadas",
        precio: 2000,
        descripcion: "Empanadas horneadas rellenas de pino tradicional",
        imagen: "assets/img/Otros/empanadasjpg.jpg"
    },
    {
        nombre: "Galletas de Chocolate",
        precio: 1500,
        descripcion: "600gr Crujientes galletas de chocolate caseras",
        imagen: "assets/img/Otros/galletas de chocolate.jpg"
    },
    {
        nombre: "Pan de Centeno",
        precio: 2500,
        descripcion: "600g(porcion) Pan artesanal de centeno, ideal para desayunos saludables",
        imagen: "assets/img/Otros/pancenteno.jpg"
    }
];

let contenedorproductos = document.getElementById("producto");

productos.forEach(prod => {
    contenedorproductos.innerHTML += `
<div class="card shadow-xl" style="background-color: #F5F5DC;">
    <figure>
        <img src="${prod.imagen}" alt="${prod.nombre}" class="h-70 w-full object-cover"/>
    </figure>
    <div class="card-body">
        <h2 class="card-title">${prod.nombre}</h2>
        <p class="font-bold">$${prod.precio}</p>
        <p>${prod.descripcion}</p>
        <div class="card-actions">
            <button class="btn w-full bg-amber-700 hover:bg-amber-800 text-white">Comprar</button>
        </div>
    </div>
</div>
    `;
});