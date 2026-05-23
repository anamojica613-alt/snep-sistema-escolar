document.addEventListener("DOMContentLoaded", () => {

    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    btnRegistrar.addEventListener("click", () => {

        const nombre = document.getElementById("nombre").value;
        const tipo = document.getElementById("tipo").value;
        const email = document.getElementById("email").value;
        const hash = document.getElementById("hash").value;
        const idInst = document.getElementById("idInstitucion").value;

        if (!nombre || !email || !hash || !idInst) {
            mostrarAlerta("✗ Por favor, completa todos los campos", "error");
            return;
        }

        const data = {
            Nombre: nombre,
            Tipo: tipo,
            Email: email,
            ContrasenaHash: hash,
            IdInstitucion: parseInt(idInst)
        };

        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

        fetch("https://localhost:44372/api/Usuario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) throw new Error("Error en el servidor");
            return response.json();
        })
        .then(result => {

            if(result){
                mostrarAlerta("✓ Usuario registrado correctamente", "success");
            }else{
                mostrarAlerta("✗ No se pudo registrar el usuario", "error");
            }

            document.getElementById("nombre").value = "";
            document.getElementById("email").value = "";
            document.getElementById("hash").value = "";
            document.getElementById("idInstitucion").value = "";
        })
        .catch(error => {
            console.error(error);
            mostrarAlerta("✗ Error de conexión con la API", "error");
        })
        .finally(() => {
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    });

    function mostrarAlerta(mensaje, tipo) {
        alerta.textContent = mensaje;
        alerta.className = `alert alert-${tipo} show`;

        setTimeout(() => {
            alerta.classList.remove("show");
        }, 4000);
    }

});