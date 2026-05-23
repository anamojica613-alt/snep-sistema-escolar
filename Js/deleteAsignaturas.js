document.addEventListener("DOMContentLoaded", () => {
    window.eliminar = function(id) {
        if (confirm("¿Estás segura de eliminar esta asignatura?")) {
            fetch(`https://localhost:44372/api/Asignatura/${id}`, {
                method: "DELETE"
            })
            .then(response => response.json())
            .then(result => {
                const alerta = document.getElementById("alerta");
                if (result) {
                    alerta.textContent = "✓ Asignatura eliminada correctamente";
                    alerta.className = "alert alert-success show";
                    setTimeout(() => alerta.classList.remove("show"), 3000);
                    location.reload();
                }
            })
            .catch(error => console.error("Error:", error));
        }
    }
});