let productos = [
    { 
        nombre: "Torta Temática (Libro)",
        precio: 28000,
        descripcion: "Biscocho relleno con mermelada",
        imagen: "assets/img/cakes/bibliatorta.jpg"
    },
    {
        nombre: "Torta Biscocho Light",
        precio: 25000,
        descripcion: "Biscocho endulzado con Stevia, ideal para dietas",
        imagen: "assets/img/cakes/biscocholighttorta.jpg"
    },
    {
        nombre: "Torta Temática (Bombardillo)",
        precio: 30000,
        descripcion: "Miloja rellena con manjar",
        imagen: "assets/img/Otros/cheesecakemaracuya.jpg"
    },
    {
        nombre: "Torta de Chocolate",
        precio: 23000,
        descripcion: "Chocolate intenso con mermelada de frambuesa",
        imagen: "assets/img/cakes/chocotorta.jpg"
    },
    {
        nombre: "Torta Temática (Flores)",
        precio: 27000,
        descripcion: "Biscocho decorado con crema y flores",
        imagen: "assets/img/cakes/florestorta.jpg"
    },
    {
        nombre: "Torta de Merengue-Lucuma",
        precio: 26000,
        descripcion: "Biscocho suave con crema de lúcuma y merengue",
        imagen: "assets/img/cakes/merengueLucumatorta.jpg"
    },
    {
        nombre: "Torta de Miloja",
        precio: 18000,
        descripcion: "Clásica torta de Miloja, dulce y cremosa",
        imagen: "assets/img/cakes/milojatorta.jpg",
        
    },
    {
        nombre: "Torta de Piña",
        precio: 21000,
        descripcion: "Biscocho con relleno de piña natural",
        imagen: "assets/img/cakes/piñatorta.jpg"
    },
    {
        nombre: "Torta Selva Negra",
        precio: 23000,
        descripcion: "Biscocho de chocolate con crema y cerezas",
        imagen: "assets/img/cakes/selvanegratorta.jpg"
    },
    {
        nombre: "Torta Floreada",
        precio: 25000,
        descripcion: "Biscocho decorado con flores comestibles",
        imagen: "assets/img/cakes/tortaflores.jpg"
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