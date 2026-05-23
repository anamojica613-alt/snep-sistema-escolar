using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class NotificacionData
    {
        public static bool registrarNotificacion(Notificacion oNotificacion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_registrarNOTIFICACION " + oNotificacion.IdUsuario + ",'" +
                        oNotificacion.Mensaje + "','" +
                        oNotificacion.Fecha.ToString("yyyy-MM-dd") + "'";
            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            else
            {
                objEst = null;
                return true;
            }
        }

        public static bool actualizarNotificacion(Notificacion oNotificacion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_actualizarNOTIFICACION " + oNotificacion.Id + "," +
                        oNotificacion.IdUsuario + ",'" +
                        oNotificacion.Mensaje + "','" +
                        oNotificacion.Fecha.ToString("yyyy-MM-dd") + "'";
            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            else
            {
                objEst = null;
                return true;
            }
        }

        public static bool eliminarNotificacion(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_eliminarNOTIFICACION " + id;
            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            else
            {
                objEst = null;
                return true;
            }
        }

        public static List<Notificacion> Listar()
        {
            List<Notificacion> oLista = new List<Notificacion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_listarNOTIFICACIONES";
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Notificacion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdUsuario = Convert.ToInt32(dr["id_usuario"]),
                        Mensaje = dr["mensaje"].ToString(),
                        Fecha = Convert.ToDateTime(dr["fecha"])
                    });
                }
                return oLista;
            }
            else
            {
                return oLista;
            }
        }

        public static List<Notificacion> Obtener(int id)
        {
            List<Notificacion> oLista = new List<Notificacion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_obtenerNOTIFICACION " + id;
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Notificacion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdUsuario = Convert.ToInt32(dr["id_usuario"]),
                        Mensaje = dr["mensaje"].ToString(),
                        Fecha = Convert.ToDateTime(dr["fecha"])
                    });
                }
                return oLista;
            }
            else
            {
                return oLista;
            }
        }
    }
} 