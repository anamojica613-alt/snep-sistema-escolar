document.addEventListener("DOMContentLoaded", () => {
    // Definimos eliminar en el objeto window para que el 'onclick' de la tabla lo encuentre
    window.eliminar = function(id) {
        if (!confirm("¿Estás segura de eliminar este estudiante? Esta acción borrará también sus notas e inasistencias.")) return;

        fetch(`https://localhost:44372/api/Estudiante/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            // Verificamos si la respuesta fue exitosa (status 200-299)
            if (!response.ok) throw new Error("Error al intentar eliminar el registro");
            return response.json();
        })
        .then(result => {
            const alerta = document.getElementById("alerta");
            if (result) {
                alerta.textContent = "✓ Estudiante eliminado correctamente";
                alerta.className = "alert alert-success show";
                
                // MEJORA: Refrescamos la tabla simulando un clic en el botón de listar
                // Esto mantiene la navegación fluida sin recargar toda la página.
                const btnListar = document.getElementById("btnListar");
                if (btnListar) {
                    btnListar.click(); 
                }

                // Ocultamos la alerta tras 3 segundos
                setTimeout(() => alerta.classList.remove("show"), 3000);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            const alerta = document.getElementById("alerta");
            alerta.textContent = "✗ No se pudo eliminar el estudiante. Verifica la conexión.";
            alerta.className = "alert alert-error show";
            setTimeout(() => alerta.classList.remove("show"), 4000);
        });
    };
});
