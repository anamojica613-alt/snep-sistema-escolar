using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class InstitucionController : ApiController
    {
        // GET api/Institucion
        public List<Institucion> Get()
        {
            return InstitucionData.Listar();
        }

        // GET api/Institucion/5
        public List<Institucion> Get(int id)
        {
            return InstitucionData.Obtener(id);
        }

        // POST api/Institucion
        public bool Post([FromBody] Institucion oInstitucion)
        {
            return InstitucionData.registrarInstitucion(oInstitucion);
        }

        // PUT api/Institucion
        public bool Put([FromBody] Institucion oInstitucion)
        {
            return InstitucionData.actualizarInstitucion(oInstitucion);
        }

        // DELETE api/Institucion/5
        public bool Delete(int id)
        {
            return InstitucionData.eliminarInstitucion(id);
        }
    }
}