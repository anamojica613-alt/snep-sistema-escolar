using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SNEP_API.Models
{
    public class Notificacion
    {
        public int Id { get; set; }
        public int IdUsuario { get; set; }
        public string Mensaje { get; set; }
        public DateTime Fecha { get; set; }
    }
}