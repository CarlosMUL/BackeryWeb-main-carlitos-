document.addEventListener("DOMContentLoaded", () => {
    const usuario = document.getElementById("usuario");
    const contrasena = document.getElementById("contrasena");
    const btnLogin = document.getElementById("btnLogin");

    // Usuario y contraseña válidos (hardcodeados)
    const user = "ca.camero@duocuc.cl";
    const pass = "pedritopablo";

    btnLogin.addEventListener("click", () => {
        if (usuario.value === user && contrasena.value === pass) {
            alert("✅ Inicio de sesión correcto");
            window.location.href = "index.html"; 
        } else {
            alert("❌ Usuario o contraseña incorrectos");
        }
    });
});