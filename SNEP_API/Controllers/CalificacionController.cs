using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class CalificacionController : ApiController
    {
        // GET api/Calificacion
        public List<Calificacion> Get()
        {
            return CalificacionData.Listar();
        }

        // GET api/Calificacion/5
        public List<Calificacion> Get(int id)
        {
            return CalificacionData.Obtener(id);
        }

        // POST api/Calificacion
        public bool Post([FromBody] Calificacion oCalificacion)
        {
            return CalificacionData.registrarCalificacion(oCalificacion);
        }

        // PUT api/Calificacion
        public bool Put([FromBody] Calificacion oCalificacion)
        {
            return CalificacionData.actualizarCalificacion(oCalificacion);
        }

        // DELETE api/Calificacion/5
        public bool Delete(int id)
        {
            return CalificacionData.eliminarCalificacion(id);
        }
    }
}