document.addEventListener("DOMContentLoaded", () => {
    const btnRegistrar = document.getElementById("btnRegistrar");
    const alerta = document.getElementById("alerta");

    btnRegistrar.addEventListener("click", () => {
        // Captura de datos
        const nombre = document.getElementById("nombre").value.trim();
        const direccion = document.getElementById("direccion").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const email = document.getElementById("email").value.trim();

        // Validaciones básicas de cliente
        if (!nombre || !direccion || !telefono || !email) {
            mostrarAlerta("✗ Todos los campos son obligatorios", "error");
            return;
        }

        // Validación simple de formato de email
        if (!email.includes("@")) {
            mostrarAlerta("✗ Ingresa un correo electrónico válido", "error");
            return;
        }

        const data = {
            Nombre: nombre,
            Direccion: direccion,
            Telefono: telefono,
            Email: email
        };

        // Estado de carga en el botón
        btnRegistrar.disabled = true;
        btnRegistrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

        fetch("https://localhost:44372/api/Institucion", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(response => {
            // Importante: verificar si la respuesta es exitosa antes de convertir a JSON
            if (!response.ok) throw new Error("Error en la respuesta de la API");
            return response.json();
        })
        .then(result => {
            if (result) {
                mostrarAlerta("✓ Institución registrada correctamente", "success");
                
                // Limpiar campos tras éxito
                document.getElementById("nombre").value = "";
                document.getElementById("direccion").value = "";
                document.getElementById("telefono").value = "";
                document.getElementById("email").value = "";
            } else {
                throw new Error("La API devolvió un resultado falso");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            mostrarAlerta("✗ Error de conexión o datos duplicados", "error");
        })
        .finally(() => {
            // Restaurar botón al finalizar (éxito o error)
            btnRegistrar.disabled = false;
            btnRegistrar.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Registrar';
        });
    });

    // Función reutilizable para alertas
    function mostrarAlerta(mensaje, tipo) {
        alerta.textContent = mensaje;
        alerta.className = `alert alert-${tipo} show`;
        setTimeout(() => {
            alerta.classList.remove("show");
        }, 4000);
    }
});
