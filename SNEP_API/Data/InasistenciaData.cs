using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class InasistenciaData
    {
        public static bool registrarInasistencia(Inasistencia oInasistencia)
        {
            ConexionBD objEst = new ConexionBD();

            // Manejo seguro de nulos para strings
            string motivo = oInasistencia.Motivo ?? "";
            string subMotivo = oInasistencia.SubMotivo ?? "";
            string archivo = oInasistencia.ArchivoSoporte ?? "";
            string archNombre = oInasistencia.ArchivoNombre ?? "";

            string sentencia = "EXECUTE usp_registrarINASISTENCIA " +
                oInasistencia.IdEstudiante + ",'" +
                oInasistencia.Fecha.ToString("yyyy-MM-dd") + "'," +
                (oInasistencia.Justificada ? 1 : 0) + ",'" +
                motivo.Replace("'", "''") + "','" +
                subMotivo.Replace("'", "''") + "','" +
                archivo.Replace("'", "''") + "','" +
                archNombre.Replace("'", "''") + "'";

            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static bool actualizarInasistencia(Inasistencia oInasistencia)
        {
            ConexionBD objEst = new ConexionBD();

            string motivo = oInasistencia.Motivo ?? "";
            string subMotivo = oInasistencia.SubMotivo ?? "";
            string archivo = oInasistencia.ArchivoSoporte ?? "";
            string archNombre = oInasistencia.ArchivoNombre ?? "";

            // Aprobada puede ser NULL (pendiente), 1 o 0
            string aprobada = oInasistencia.Aprobada.HasValue
                ? (oInasistencia.Aprobada.Value ? "1" : "0")
                : "NULL";

            string sentencia = "EXECUTE usp_actualizarINASISTENCIA " +
                oInasistencia.Id + "," +
                oInasistencia.IdEstudiante + ",'" +
                oInasistencia.Fecha.ToString("yyyy-MM-dd") + "'," +
                (oInasistencia.Justificada ? 1 : 0) + ",'" +
                motivo.Replace("'", "''") + "','" +
                subMotivo.Replace("'", "''") + "'," +
                aprobada + ",'" +
                archivo.Replace("'", "''") + "','" +
                archNombre.Replace("'", "''") + "'";

            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static bool eliminarInasistencia(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_eliminarINASISTENCIA " + id;
            if (!objEst.EjecutarSentencia(sentencia, false))
            {
                objEst = null;
                return false;
            }
            objEst = null;
            return true;
        }

        public static List<Inasistencia> Listar()
        {
            List<Inasistencia> oLista = new List<Inasistencia>();
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_listarINASISTENCIAS";

            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Inasistencia()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdEstudiante = Convert.ToInt32(dr["id_estudiante"]),
                        Fecha = Convert.ToDateTime(dr["fecha"]),
                        Justificada = Convert.ToBoolean(dr["justificada"]),
                        Motivo = dr["motivo"].ToString(),
                        SubMotivo = dr["sub_motivo"].ToString(),
                        Aprobada = dr["aprobada"] == DBNull.Value
                                            ? (bool?)null
                                            : Convert.ToBoolean(dr["aprobada"]),
                        ArchivoSoporte = dr["archivo_soporte"].ToString(),
                        ArchivoNombre = dr["archivo_nombre"].ToString()
                    });
                }
            }
            return oLista;
        }

        public static List<Inasistencia> Obtener(int id)
        {
            List<Inasistencia> oLista = new List<Inasistencia>();
            ConexionBD objEst = new ConexionBD();
            string sentencia = "EXECUTE usp_obtenerINASISTENCIA " + id;

            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Inasistencia()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        IdEstudiante = Convert.ToInt32(dr["id_estudiante"]),
                        Fecha = Convert.ToDateTime(dr["fecha"]),
                        Justificada = Convert.ToBoolean(dr["justificada"]),
                        Motivo = dr["motivo"].ToString(),
                        SubMotivo = dr["sub_motivo"].ToString(),
                        Aprobada = dr["aprobada"] == DBNull.Value
                                            ? (bool?)null
                                            : Convert.ToBoolean(dr["aprobada"]),
                        ArchivoSoporte = dr["archivo_soporte"].ToString(),
                        ArchivoNombre = dr["archivo_nombre"].ToString()
                    });
                }
            }
            return oLista;
        }
    }
}