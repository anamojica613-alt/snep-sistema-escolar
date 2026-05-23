using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.ComponentModel.DataAnnotations.Schema;

namespace SNEP_API.Models
{
    [Table("Estudiantes")]
    public class Estudiante
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Grado { get; set; }
        public int IdPadre { get; set; }
        public int IdInstitucion { get; set; }
    }
}