
    const btnRegister = document.getElementById("btnRegister");

    btnRegister.addEventListener("click", () => {
        // Captura de valores
        const usuario = document.getElementById("usuario").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value;
        const confirmar = document.getElementById("confirmarcontraseña").value;

        // Validaciones
        if (!usuario || !correo || !contrasena || !confirmar) {
            alert(" Por favor complete todos los campos.");
            return;
        }

        if (contrasena !== confirmar) {
            alert(" Las contraseñas no coinciden.");
            return;
        }

        // Si pasa todo → mensaje y redirigir
        alert(" Registro creado correctamente");
        window.location.href = "login.html";
    });
;