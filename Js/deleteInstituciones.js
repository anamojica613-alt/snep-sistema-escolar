document.addEventListener("DOMContentLoaded", () => {
    // Definimos eliminar en window para acceso global desde el onclick
    window.eliminar = function(id) {
        if (!confirm("¿Estás segura de eliminar esta institución?")) return;

        fetch(`https://localhost:44372/api/Institucion/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            // Validación de respuesta del servidor (crucial para errores 404 o 500)
            if (!response.ok) throw new Error("Error en la respuesta del servidor");
            return response.json();
        })
        .then(result => {
            const alerta = document.getElementById("alerta");
            if (result) {
                alerta.textContent = "✓ Institución eliminada correctamente";
                alerta.className = "alert alert-success show";
                
                // MEJORA: Refrescamos la tabla simulando un clic en el botón de listar
                // Esto evita el parpadeo de recargar toda la página (location.reload)
                const btnListar = document.getElementById("btnListar");
                if (btnListar) btnListar.click(); 

                // Ocultar alerta tras 3 segundos
                setTimeout(() => alerta.classList.remove("show"), 3000);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            const alerta = document.getElementById("alerta");
            // Nota: Suele fallar si hay usuarios o estudiantes vinculados a la institución
            alerta.textContent = "✗ Error: No se puede eliminar si tiene registros asociados.";
            alerta.className = "alert alert-error show";
            setTimeout(() => alerta.classList.remove("show"), 4000);
        });
    }
});
