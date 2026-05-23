using System;
using System.Collections.Generic;
using System.Web.Http;
using SNEP_API.Data;
using SNEP_API.Models;

namespace SNEP_API.Controllers
{
    public class NotificacionController : ApiController
    {
        // GET api/Notificacion
        public List<Notificacion> Get()
        {
            return NotificacionData.Listar();
        }

        // GET api/Notificacion/5
        public List<Notificacion> Get(int id)
        {
            return NotificacionData.Obtener(id);
        }

        // POST api/Notificacion
        public bool Post([FromBody] Notificacion oNotificacion)
        {
            return NotificacionData.registrarNotificacion(oNotificacion);
        }

        // PUT api/Notificacion
        public bool Put([FromBody] Notificacion oNotificacion)
        {
            return NotificacionData.actualizarNotificacion(oNotificacion);
        }

        // DELETE api/Notificacion/5
        public bool Delete(int id)
        {
            return NotificacionData.eliminarNotificacion(id);
        }
    }
}