using SNEP_API.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;

namespace SNEP_API.Data
{
    public class UsuarioData
    {
        public static bool registrarUsuario(Usuario oUsuario)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_registrarUSUARIO '" + oUsuario.Nombre + "',   '" +
                        oUsuario.Tipo + "','" + oUsuario.Email + "','" +
                        oUsuario.ContrasenaHash + "'," + oUsuario.IdInstitucion;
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
        public static bool actualizarUsuario(Usuario oUsuario)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_actualizarUSUARIO " + oUsuario.Id + ",'" +
                        oUsuario.Nombre + "','" + oUsuario.Tipo + "','" +
                        oUsuario.Email + "'," + oUsuario.IdInstitucion;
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

        public static bool eliminarUsuario(int id)
        {
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_eliminarUSUARIO " + id;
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

        public static List<Usuario> Listar()
        {
            List<Usuario> oListaUsuario = new List<Usuario>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_listarUSUARIOS";
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oListaUsuario.Add(new Usuario()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Tipo = dr["tipo"].ToString(),
                        Email = dr["email"].ToString(),
                        ContrasenaHash = dr["contrasena_hash"].ToString(),
                        IdInstitucion = Convert.ToInt32(dr["id_institucion"])
                    });
                }
                return oListaUsuario;
            }
            else
            {
                return oListaUsuario;
            }
        }

        public static List<Usuario> Obtener(int id)
        {
            List<Usuario> oListaUsuario = new List<Usuario>();
            ConexionBD objEst = new ConexionBD();
            string sentencia;
            sentencia = "EXECUTE usp_obtenerUSUARIO " + id;
            if (objEst.Consultar(sentencia, false))
            {
                SqlDataReader dr = objEst.Reader;
                while (dr.Read())
                {
                    oListaUsuario.Add(new Usuario()
                    {
                        Id = Convert.ToInt32(dr["id"]),
                        Nombre = dr["nombre"].ToString(),
                        Tipo = dr["tipo"].ToString(),
                        Email = dr["email"].ToString(),
                        ContrasenaHash = dr["contrasena_hash"].ToString(),
                        IdInstitucion = Convert.ToInt32(dr["id_institucion"])
                    });
                }
                return oListaUsuario;
            }
            else
            {
                return oListaUsuario;
            }
        }
    }
}
