document.addEventListener("DOMContentLoaded", () => {

    // Definimos eliminar en window para que el botón de la tabla lo encuentre
    window.eliminar = function(id) {

        if (!confirm("¿Estás segura de eliminar esta calificación? Esta acción no se puede deshacer.")) {
            return;
        }

        fetch(`https://localhost:44372/api/Calificacion/${id}`, {
            method: "DELETE"
        })
        .then(response => {

            if (!response.ok) {
                throw new Error("Error en la respuesta del servidor");
            }

            return true;
        })
        .then(() => {

            const alerta = document.getElementById("alerta");

            if (alerta) {
                alerta.textContent = "✓ Calificación eliminada correctamente";
                alerta.className = "alert alert-success show";

                setTimeout(() => {
                    alerta.classList.remove("show");
                }, 3000);
            }

            const btnListar = document.getElementById("btnListar");
            if (btnListar) {
                btnListar.click();
            }

        })
        .catch(error => {

            console.error("Error:", error);

            const alerta = document.getElementById("alerta");

            if (alerta) {
                alerta.textContent = "✗ Error: No se pudo eliminar la calificación.";
                alerta.className = "alert alert-error show";

                setTimeout(() => {
                    alerta.classList.remove("show");
                }, 3000);
            }
        });
    };

});