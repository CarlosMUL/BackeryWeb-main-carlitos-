let productos = [
    { 
        nombre: "Bizcocho de Chocolate",
        precio: 1200,
        descripcion: "Bizcocho esponjoso de chocolate, ideal para acompañar con café o té",
        imagen: "assets/img/Otros/Bizcocho-Chocolate.jpg"
    },
    {
        nombre: "Cheesecake de Maracuyá",
        precio: 1400,
        descripcion: "Suave tarta de queso con topping de maracuyá",
        imagen: "assets/img/Otros/cheesecakemaracuya.jpg"
    },
    {
        nombre: "Torta Mil Hojas",
        precio: 1800,
        descripcion: "Crujientes capas de masa rellenas con manjar y crema pastelera",
        imagen: "assets/img/Otros/Mil-Hojas-Manjar-Pastelera_1.jpg"
    },
    {
        nombre: "Pasteles Variados",
        precio: 800,
        descripcion: "c/u Selección de pasteles surtidos, frescos y artesanales",
        imagen: "assets/img/Otros/pasteles.jpg"
    },
    {
        nombre: "Pie de Limón",
        precio: 12000,
        descripcion: "Clásico pie de limón con base crocante y merengue suave",
        imagen: "assets/img/Otros/piedelimon.jpg"
    },
    {
        nombre: "Tarta de Frutas",
        precio: 13000,
        descripcion: "Tarta con base de bizcocho y frutas frescas de temporada",
        imagen: "assets/img/Otros/tartadefrutas.jpg"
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