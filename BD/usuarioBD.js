
import Usuario from "../models/usuario.js";

//const Usuario = require("../models/usuario.js");
export function crearUsuario({ nombre_usu, email, contraseña, rol }) {
  try {
    const usuarioObj = new Usuario({ nombre_usu, email, contraseña, rol });
    usuarioObj.save();
    console.log("Usuario registrado en MongoDB");
  } catch (err) {
    console.log("Error al guardar usuario: " + err);
  }
}

export async function mostrarUsuariosPorRol(rol) {
  try {
    const usuarios = await Usuario.find({ rol });
    return usuarios;
  } catch (error) {
    console.error("Error al mostrar usuarios por rol:", error);
    return [];
  }
}

export async function mostrarUsuarios() {
  try {
    const usuarios = await Usuario.find();
    return usuarios;
  } catch (err) {
    console.log("Error al obtener usuarios: " + err);
  }
}

export async function buscarUsuarioPorId(id) {
  try {
    const usuario = await Usuario.findById(id);
    return usuario;
  } catch (err) {
    console.log("Error al buscar usuario: " + err);
  }
}

export async function editarUsuario({ id, nombre_usu, email, contraseña, rol }) {
  try {
    const respuesta = await Usuario.findByIdAndUpdate(id, {
      nombre_usu,
      email,
      contraseña,
      rol
    });
    return respuesta;
  } catch (err) {
    console.log("Error al editar usuario: " + err);
  }
}

export async function borrarUsuario(id) {
  try {
    const respuesta = await Usuario.findByIdAndDelete(id);
    return respuesta;
  } catch (err) {
    console.log("Error al borrar usuario: " + err);
  }
}

export const iniciarSesion = async (req, res) => {
  const { email, contraseña } = req.body;

  const user = await Usuario.findOne({ email });
  if (!user) return res.status(400).send("Usuario no existe");

  const coincide = await bcrypt.compare(contraseña, user.contraseña);
  if (!coincide) return res.status(400).send("Contraseña incorrecta");

  req.session.user = user;
  res.redirect(`/portal_${user.rol.toLowerCase()}`);
}

export const cambiarRol = async (req, res) => {
  const { id, nuevoRol } = req.body;

  await Usuario.findByIdAndUpdate(id, { rol: nuevoRol });
  res.redirect("/portal_administrador");
}

export async function editarPerfil(req, res) {
  try {
    const id = req.params.id;
    const updateData = {
      nombre_usu: req.body.nombre_usu,
      email: req.body.email,
    };
    if (req.body.contraseña && req.body.contraseña.trim() !== "") {
      updateData.contraseña = req.body.contraseña;
    }
    if (req.file) {
      updateData.foto = req.file.filename;
    }
    await Usuario.findByIdAndUpdate(id, updateData, { new: true });
    res.redirect("back");
  } catch (err) {
    console.error("Error al editar perfil:", err);
    res.status(500).send("Error al editar perfil");
  }
}