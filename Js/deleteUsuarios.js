document.addEventListener("DOMContentLoaded", () => {
    // Usamos window.eliminar para que el 'onclick' de la tabla lo encuentre siempre
    window.eliminar = function(id) {
        if (!confirm("¿Estás segura de eliminar este usuario?")) return;

        fetch(`https://localhost:44372/api/Usuario/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            // Importante: verificar si la respuesta es exitosa (200-299)
            if (!response.ok) throw new Error("Error en el servidor al intentar eliminar");
            return response.json();
        })
        .then(result => {
            const alerta = document.getElementById("alerta");
            if (result) {
                alerta.textContent = "✓ Usuario eliminado correctamente";
                alerta.className = "alert alert-success show";
                
                // MEJORA: En lugar de recargar la página, refrescamos solo la tabla
                // Buscamos el botón 'Ver todos' y le damos clic automáticamente
                const btnListar = document.getElementById("btnListar");
                if (btnListar) btnListar.click(); 

                // Ocultar la alerta después de 3 segundos
                setTimeout(() => alerta.classList.remove("show"), 3000);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            const alerta = document.getElementById("alerta");
            alerta.textContent = "✗ Error: No se pudo eliminar el registro";
            alerta.className = "alert alert-error show";
            setTimeout(() => alerta.classList.remove("show"), 3000);
        });
    }
});
