using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class EstudianteController : ApiController
    {
        // GET api/Estudiante
        public List<Estudiante> Get()
        {
            return EstudianteData.Listar();
        }

        // GET api/Estudiante/5
        public List<Estudiante> Get(int id)
        {
            return EstudianteData.Obtener(id);
        }

        // POST api/Estudiante
        public bool Post([FromBody] Estudiante oEstudiante)
        {
            return EstudianteData.registrarEstudiante(oEstudiante);
        }

        // PUT api/Estudiante
        public bool Put([FromBody] Estudiante oEstudiante)
        {
            return EstudianteData.actualizarEstudiante(oEstudiante);
        }

        // DELETE api/Estudiante/5
        public bool Delete(int id)
        {
            return EstudianteData.eliminarEstudiante(id);
        }
    }
}