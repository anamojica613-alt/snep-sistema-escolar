using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class UsuarioController : ApiController
    {
        // GET api/Usuario
        public List<Usuario> Get()
        {
            return UsuarioData.Listar();
        }

        // GET api/Usuario/5
        public List<Usuario> Get(int id)
        {
            return UsuarioData.Obtener(id);
        }

        // POST api/Usuario
        public bool Post([FromBody] Usuario oUsuario)
        {
            return UsuarioData.registrarUsuario(oUsuario);
        }

        // PUT api/Usuario
        public bool Put([FromBody] Usuario oUsuario)
        {
            return UsuarioData. actualizarUsuario(oUsuario);
        }

        // DELETE api/Usuario/5
        public bool Delete(int id)
        {
            return UsuarioData.eliminarUsuario(id);
        }
    }
}