document.addEventListener("DOMContentLoaded", () => {
    // Definimos eliminar en window para que el botón de la tabla lo encuentre
    window.eliminar = function(id) {
        if (!confirm("¿Estás segura de eliminar este registro de inasistencia?")) return;

        fetch(`https://localhost:44372/api/Inasistencia/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            // Validación de respuesta del servidor (evita errores si el servidor falla)
            if (!response.ok) throw new Error("No se pudo eliminar el registro.");
            return response.json();
        })
        .then(result => {
            const alerta = document.getElementById("alerta");
            if (result) {
                alerta.textContent = "✓ Inasistencia eliminada correctamente";
                alerta.className = "alert alert-success show";
                
                // MEJORA: Refrescamos la tabla simulando un clic en el botón de listar
                // Esto mantiene la navegación fluida sin recargar la página completa
                const btnListar = document.getElementById("btnListar");
                if (btnListar) btnListar.click(); 

                // Ocultar la alerta después de 3 segundos
                setTimeout(() => alerta.classList.remove("show"), 3000);
            } else {
                throw new Error("La API no pudo procesar la eliminación.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            const alerta = document.getElementById("alerta");
            alerta.textContent = "✗ Error: No se pudo conectar con el servidor.";
            alerta.className = "alert alert-error show";
            setTimeout(() => alerta.classList.remove("show"), 3000);
        });
    }
});
