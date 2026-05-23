using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class CalificacionData
    {
        public static bool registrarCalificacion(Calificacion oCalificacion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_registrarCALIFICACION " +
                oCalificacion.IdEstudiante + "," +
                oCalificacion.IdAsignatura + "," +
                oCalificacion.IdDocente + "," +
                oCalificacion.CalificacionNota.ToString(System.Globalization.CultureInfo.InvariantCulture) + "," +
                oCalificacion.Periodo;

            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static bool actualizarCalificacion(Calificacion oCalificacion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_actualizarCALIFICACION " +
                oCalificacion.Id + "," +
                oCalificacion.IdEstudiante + "," +
                oCalificacion.IdAsignatura + "," +
                oCalificacion.IdDocente + "," +
                oCalificacion.CalificacionNota.ToString(System.Globalization.CultureInfo.InvariantCulture) + "," +
                oCalificacion.Periodo;

            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static bool eliminarCalificacion(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_eliminarCALIFICACION " + id;
            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static List<Calificacion> Listar()
        {
            List<Calificacion> oLista = new List<Calificacion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_listarCALIFICACIONES";

            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Calificacion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdEstudiante = Convert.ToInt32(dr["id_estudiante"]),
                        NombreEstudiante = dr["nombre_estudiante"].ToString(),
                        IdAsignatura = Convert.ToInt32(dr["id_asignatura"]),
                        NombreAsignatura = dr["nombre_asignatura"].ToString(),
                        IdDocente = Convert.ToInt32(dr["id_docente"]),
                        NombreDocente = dr["nombre_docente"].ToString(),
                        CalificacionNota = Convert.ToDecimal(dr["calificacion"]),
                        Periodo = Convert.ToInt32(dr["periodo"]),
                        FechaRegistro = Convert.ToDateTime(dr["fecha_registro"])
                    });
                }
            }
            return oLista;
        }

        public static List<Calificacion> Obtener(int id)
        {
            List<Calificacion> oLista = new List<Calificacion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_obtenerCALIFICACION " + id;

            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Calificacion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdEstudiante = Convert.ToInt32(dr["id_estudiante"]),
                        NombreEstudiante = dr["nombre_estudiante"].ToString(),
                        IdAsignatura = Convert.ToInt32(dr["id_asignatura"]),
                        NombreAsignatura = dr["nombre_asignatura"].ToString(),
                        IdDocente = Convert.ToInt32(dr["id_docente"]),
                        NombreDocente = dr["nombre_docente"].ToString(),
                        CalificacionNota = Convert.ToDecimal(dr["calificacion"]),
                        Periodo = Convert.ToInt32(dr["periodo"]),
                        FechaRegistro = Convert.ToDateTime(dr["fecha_registro"])
                    });
                }
            }
            return oLista;
        }
    }
}