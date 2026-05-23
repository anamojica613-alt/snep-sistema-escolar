using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SNEP_API.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Tipo { get; set; }
        public string Email { get; set; }
        public string ContrasenaHash { get; set; }
        public int IdInstitucion { get; set; }
    }
}