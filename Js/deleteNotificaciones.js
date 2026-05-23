document.addEventListener("DOMContentLoaded", () => {
    // Definimos eliminar en window para que el botón de la tabla lo encuentre
    window.eliminar = function(id) {
        if (!confirm("¿Estás segura de eliminar esta notificación?")) return;

        fetch(`https://localhost:44372/api/Notificacion/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            // Validación de respuesta del servidor
            if (!response.ok) throw new Error("No se pudo eliminar la notificación.");
            return response.json();
        })
        .then(result => {
            const alerta = document.getElementById("alerta");
            if (result) {
                alerta.textContent = "✓ Notificación eliminada correctamente";
                alerta.className = "alert alert-success show";
                
                // MEJORA: Refrescamos la tabla simulando un clic en el botón de listar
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
