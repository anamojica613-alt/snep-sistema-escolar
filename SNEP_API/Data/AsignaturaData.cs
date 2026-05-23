using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class AsignaturaData
    {
        public static bool registrarAsignatura(Asignatura oAsignatura)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_registrarASIGNATURA '" + oAsignatura.Nombre + "'";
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

        public static bool actualizarAsignatura(Asignatura oAsignatura)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_actualizarASIGNATURA " + oAsignatura.Id + ",'" +
                        oAsignatura.Nombre + "'";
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

        public static bool eliminarAsignatura(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_eliminarASIGNATURA " + id;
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

        public static List<Asignatura> Listar()
        {
            List<Asignatura> oLista = new List<Asignatura>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_listarASIGNATURAS";
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Asignatura()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString()
                    });
                }
                return oLista;
            }
            else
            {
                return oLista;
            }
        }

        public static List<Asignatura> Obtener(int id)
        {
            List<Asignatura> oLista = new List<Asignatura>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_obtenerASIGNATURA " + id;
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Asignatura()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString()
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