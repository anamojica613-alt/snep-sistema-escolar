using System;

namespace SNEP_API.Models
{
    public class Calificacion
    {
        public int Id { get; set; }
        public int IdEstudiante { get; set; }
        public string NombreEstudiante { get; set; }   // viene del JOIN
        public int IdAsignatura { get; set; }
        public string NombreAsignatura { get; set; }   // viene del JOIN
        public int IdDocente { get; set; }
        public string NombreDocente { get; set; }      // viene del JOIN
        public decimal CalificacionNota { get; set; }
        public int Periodo { get; set; }
        public DateTime FechaRegistro { get; set; }
    }
}