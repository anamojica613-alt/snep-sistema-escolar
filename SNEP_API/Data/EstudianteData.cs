using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class EstudianteData
    {
        public static bool registrarEstudiante(Estudiante oEstudiante)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_registrarESTUDIANTE '" + oEstudiante.Nombre + "','" +
                        oEstudiante.Grado + "'," + oEstudiante.IdPadre + "," +
                        oEstudiante.IdInstitucion;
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

        public static bool actualizarEstudiante(Estudiante oEstudiante)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_actualizarESTUDIANTE " + oEstudiante.Id + ",'" +
                        oEstudiante.Nombre + "','" + oEstudiante.Grado + "'," +
                        oEstudiante.IdPadre + "," + oEstudiante.IdInstitucion;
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

        public static bool eliminarEstudiante(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_eliminarESTUDIANTE " + id;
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

        public static List<Estudiante> Listar()
        {
            List<Estudiante> oLista = new List<Estudiante>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_listarESTUDIANTES";
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Estudiante()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Grado = dr["grado"].ToString(),
                        IdPadre = Convert.ToInt32(dr["id_padre"]),
                        IdInstitucion = Convert.ToInt32(dr["id_institucion"])
                    });
                }
                return oLista;
            }
            else
            {
                return oLista;
            }
        }

        public static List<Estudiante> Obtener(int id)
        {
            List<Estudiante> oLista = new List<Estudiante>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_obtenerESTUDIANTE " + id;
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Estudiante()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Grado = dr["grado"].ToString(),
                        IdPadre = Convert.ToInt32(dr["id_padre"]),
                        IdInstitucion = Convert.ToInt32(dr["id_institucion"])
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