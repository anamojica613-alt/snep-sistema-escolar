using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class InasistenciaController : ApiController
    {
        // GET api/Inasistencia
        public List<Inasistencia> Get()
        {
            return InasistenciaData.Listar();
        }

        // GET api/Inasistencia/5
        public List<Inasistencia> Get(int id)
        {
            return InasistenciaData.Obtener(id);
        }

        // POST api/Inasistencia
        public bool Post([FromBody] Inasistencia oInasistencia)
        {
            return InasistenciaData.registrarInasistencia(oInasistencia);
        }

        // PUT api/Inasistencia
        public bool Put([FromBody] Inasistencia oInasistencia)
        {
            return InasistenciaData.actualizarInasistencia(oInasistencia);
        }

        // DELETE api/Inasistencia/5
        public bool Delete(int id)
        {
            return InasistenciaData.eliminarInasistencia(id);
        }
    }
}