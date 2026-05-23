using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class AsignaturaController : ApiController
    {
        // GET api/Asignatura
        public List<Asignatura> Get()
        {
            return AsignaturaData.Listar();
        }

        // GET api/Asignatura/5
        public List<Asignatura> Get(int id)
        {
            return AsignaturaData.Obtener(id);
        }

        // POST api/Asignatura
        public bool Post([FromBody] Asignatura oAsignatura)
        {
            return AsignaturaData.registrarAsignatura(oAsignatura);
        }

        // PUT api/Asignatura
        public bool Put([FromBody] Asignatura oAsignatura)
        {
            return AsignaturaData.actualizarAsignatura(oAsignatura);
        }

        // DELETE api/Asignatura/5
        public bool Delete(int id)
        {
            return AsignaturaData.eliminarAsignatura(id);
        }
    }
}