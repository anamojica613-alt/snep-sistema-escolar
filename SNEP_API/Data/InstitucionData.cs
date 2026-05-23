using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using SNEP_API.Models;

namespace SNEP_API.Data
{
    public class InstitucionData
    {
        public static bool registrarInstitucion(Institucion oInstitucion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_registrarINSTITUCION '" + oInstitucion.Nombre + "','" +
                        oInstitucion.Direccion + "','" + oInstitucion.Telefono + "','" +
                        oInstitucion.Email + "'";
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

        public static bool actualizarInstitucion(Institucion oInstitucion)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_actualizarINSTITUCION " + oInstitucion.Id + ",'" +
                        oInstitucion.Nombre + "','" + oInstitucion.Direccion + "','" +
                        oInstitucion.Telefono + "','" + oInstitucion.Email + "'";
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

        public static bool eliminarInstitucion(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_eliminarINSTITUCION " + id;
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

        public static List<Institucion> Listar()
        {
            List<Institucion> oLista = new List<Institucion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_listarINSTITUCIONES";
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Institucion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Direccion = dr["direccion"].ToString(),
                        Telefono = dr["telefono"].ToString(),
                        Email = dr["email"].ToString()
                    });
                }
                return oLista;
            }
            else
            {
                return oLista;
            }
        }

        public static List<Institucion> Obtener(int id)
        {
            List<Institucion> oLista = new List<Institucion>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_obtenerINSTITUCION " + id;
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oLista.Add(new Institucion()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Direccion = dr["direccion"].ToString(),
                        Telefono = dr["telefono"].ToString(),
                        Email = dr["email"].ToString()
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