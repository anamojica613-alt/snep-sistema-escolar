using System;

namespace SNEP_API.Models
{
    public class Inasistencia
    {
        public int Id { get; set; }
        public int IdEstudiante { get; set; }
        public DateTime Fecha { get; set; }
        public bool Justificada { get; set; }
        public string Motivo { get; set; }
        public string SubMotivo { get; set; }
        public bool? Aprobada { get; set; }        // null = pendiente, true = aprobada, false = rechazada
        public string ArchivoSoporte { get; set; } // Base64 del archivo
        public string ArchivoNombre { get; set; }  // Nombre del archivo
    }
}