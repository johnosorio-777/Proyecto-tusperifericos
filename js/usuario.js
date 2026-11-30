
function leer(nombre) {
    return JSON.parse(localStorage.getItem(nombre)) || [];
}

function iniciarPerfil() {
    
    const sesion = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (sesion === null) {
        alert("Debes iniciar sesión");
        window.location = "index.html";
        return;
    }

    const usuarios = leer("usuarios");

    
    let usuario = null;
    for (const u of usuarios) {
        if (u.email === sesion.email) {
            usuario = u;
        }
    }

    
    document.getElementById("correoInput").value = usuario.email;
    document.getElementById("nombreInput").value = usuario.nombre || "";
    document.getElementById("telefonoInput").value = usuario.telefono || "";

    
    function guardar() {
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    }

    
    document.getElementById("formularioDatos").addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = document.getElementById("nombreInput").value.trim();
        const telefono = document.getElementById("telefonoInput").value.trim();

        
        if (nombre.length < 3) {
            alert("El nombre debe tener mínimo 3 caracteres");
            return;
        }

        
        if (telefono.length !== 9 || isNaN(telefono)) {
            alert("El teléfono debe tener 9 números");
            return;
        }

        usuario.nombre = nombre;
        usuario.telefono = telefono;
        guardar();
        alert("Datos guardados");
    });

    document.getElementById("formularioClave").addEventListener("submit", function (event) {
        event.preventDefault();

        const actual = document.getElementById("claveActual").value;
        const nueva = document.getElementById("claveNueva").value;
        const repetida = document.getElementById("claveRepetida").value;

       
        if (actual !== usuario.clave) {
            alert("La contraseña actual es incorrecta");
            return;
        }

      
        if (nueva.length < 6) {
            alert("La contraseña nueva debe tener mínimo 6 caracteres");
            return;
        }

        
        if (nueva !== repetida) {
            alert("Las contraseñas nuevas no coinciden");
            return;
        }

        usuario.clave = nueva;
        guardar();
        alert("Contraseña actualizada");
        document.getElementById("formularioClave").reset();
        modalClave.style.display = "none";
    });
}

iniciarPerfil();


const modalClave = document.getElementById("modalClave");


document.getElementById("abrirModal").addEventListener("click", function () {
    modalClave.style.display = "block";
});


document.getElementById("cerrarModal").addEventListener("click", function () {
    modalClave.style.display = "none";
});