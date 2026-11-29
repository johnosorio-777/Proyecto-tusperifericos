function leer(nombre) {
    let lista = JSON.parse(localStorage.getItem(nombre));
    if (lista === null) {
        lista = [];
    }
    return lista;
}

// Devuelve cuántas unidades de un producto ya están en el carrito
function cantidadEnCarrito(nombre) {
    const carrito = leer("carrito");
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].nombre === nombre) {
            if (carrito[i].cantidad) {
                return carrito[i].cantidad;
            }
            return 1;
        }
    }
    return 0;
}

function iniciarCatalogo() {
    // VALIDACIÓN 1: hay que haber iniciado sesión
    const sesion = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (sesion === null) {
        alert("Debes iniciar sesión para ver el catálogo");
        window.location = "index.html";
        return;
    }

    const listaCatalogo = document.getElementById("listaCatalogo");
    const mensajeVacio = document.getElementById("mensajeVacio");
    const buscarInput = document.getElementById("buscarInput");
    const filtroCategoria = document.getElementById("filtroCategoria");

    function agregar(producto) {
        // VALIDACIÓN 2: no se puede comprar un producto agotado
        if (producto.stock <= 0) {
            alert("Este producto está agotado");
            return;
        }

        // VALIDACIÓN 3: no se puede pedir más unidades que el stock
        if (cantidadEnCarrito(producto.nombre) >= producto.stock) {
            alert("Ya tienes en el carrito todo el stock disponible (" + producto.stock + ")");
            return;
        }

        agregarAlCarrito(producto.nombre, producto.precio);
    }

    function mostrarCatalogo() {
        const productos = leer("productos");
        const texto = buscarInput.value.trim().toLowerCase();
        const categoria = filtroCategoria.value;
        let mostrados = 0;

        listaCatalogo.innerHTML = "";

        for (let i = 0; i < productos.length; i++) {
            const p = productos[i];

            if (p.nombre.toLowerCase().indexOf(texto) === -1) {
                continue;
            }
            if (categoria !== "" && p.categoria !== categoria) {
                continue;
            }

            const tarjeta = document.createElement("div");
            tarjeta.className = "producto";

            const etiqueta = document.createElement("span");
            etiqueta.className = "categoria";
            etiqueta.textContent = p.categoria;

            const titulo = document.createElement("h3");
            titulo.textContent = p.nombre;

            const descripcion = document.createElement("p");
            descripcion.className = "descripcion";
            descripcion.textContent = p.descripcion || "Sin descripción";

            const precio = document.createElement("p");
            precio.className = "precio";
            precio.textContent = "$" + Number(p.precio).toLocaleString("es-CL");

            const stock = document.createElement("p");
            stock.className = "stock";
            stock.textContent = "Stock: " + p.stock;

            const boton = document.createElement("button");
            if (p.stock <= 0) {
                boton.textContent = "Agotado";
                boton.disabled = true;
            } else {
                boton.textContent = "Agregar al carrito";
                boton.addEventListener("click", function () {
                    agregar(p);
                });
            }

            tarjeta.appendChild(etiqueta);
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);
            tarjeta.appendChild(precio);
            tarjeta.appendChild(stock);
            tarjeta.appendChild(boton);
            listaCatalogo.appendChild(tarjeta);

            mostrados = mostrados + 1;
        }

        if (mostrados === 0) {
            mensajeVacio.style.display = "block";
        } else {
            mensajeVacio.style.display = "none";
        }
    }

    buscarInput.addEventListener("input", mostrarCatalogo);
    filtroCategoria.addEventListener("change", mostrarCatalogo);

    mostrarCatalogo();
}

iniciarCatalogo();