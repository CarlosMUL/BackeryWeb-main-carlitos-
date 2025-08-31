let productos = [
    {
        nombre: "Otros",
        precio: "Cocteles, Alfajores, Mendozinos,etc",
        descripcion: "produtos por Unidad o al por mayor",
        imagen: "assets/img/Otros/Alfajores.jpg",
        url: "otros.html"
    },
    {
        nombre: "Tortas",
        precio: "Tortas De cumpleaños, Matrimonios",
        descripcion: "Productos a Pedido o estandar",
        imagen: "assets/img/cakes/florestorta.jpg",
        url: "tortas.html"
    },
    {
        nombre: "Pasteles",
        precio: "Tartas, Kutchen, Pie",
        descripcion: "Por Porciones o completas",
        imagen: "assets/img/Otros/cheesecakemaracuya.jpg",
        url: "pasteles.html"
    },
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
        <p class="font-bold">${prod.precio}</p>
        <p>${prod.descripcion}</p>
        <div class="card-actions">
            <button class="btn w-full bg-amber-700 hover:bg-amber-800 text-white" 
                onclick="window.location.href='${prod.url}'">
                Cotizar
            </button>
        </div>
    </div>
</div>
    `;
});