// controllers/calificacionController.js
import Calificacion from "../models/calificacion.js";

//const Calificacion = require("../models/calificacion.js");

// Crear nueva calificación
export function crearCalificacion({ alumno, profesor, materia, parcial1, parcial2, parcial3 }) {
  try {
    const promedio = (parcial1 + parcial2 + parcial3) / 3;
    const calificacionObj = new Calificacion({
      alumno,
      profesor,
      materia,
      parcial1,
      parcial2,
      parcial3,
      promedio
    });
    calificacionObj.save();
    console.log("Calificación registrada en MongoDB");
  } catch (err) {
    console.log("Error al guardar calificación: " + err);
  }
}

// Mostrar todas las calificaciones
export async function mostrarCalificaciones() {
  try {
    const calificaciones = await Calificacion.find().populate("alumno", "nombre_usu")
      .populate("materia", "nombre_mat")
      .populate("profesor", "nombre_usu")
      .lean();
    return calificaciones;
  } catch (err) {
    console.log("Error al obtener calificaciones: " + err);
  }
}

// Buscar calificación por ID
export async function buscarCalificacionPorId(id) {
  try {
    const calificacion = await Calificacion.findById(id);
    return calificacion;
  } catch (err) {
    console.log("Error al buscar calificación: " + err);
  }
}

// Editar calificación
export async function editarCalificacion({ id, parcial1, parcial2, parcial3 }) {
  try {
    const promedio = (parcial1 + parcial2 + parcial3) / 3;
    const respuesta = await Calificacion.findByIdAndUpdate(id, {
      parcial1,
      parcial2,
      parcial3,
      promedio
    });
    return respuesta;
  } catch (err) {
    console.log("Error al editar calificación: " + err);
  }
}

// Borrar calificación
export async function borrarCalificacion(id) {
  try {
    const respuesta = await Calificacion.findByIdAndDelete(id);
    return respuesta;
  } catch (err) {
    console.log("Error al borrar calificación: " + err);
  }
}

export const asignarCalificacion = async (req, res) => {
  const { alumno, materia, parcial1, parcial2, parcial3 } = req.body;

  const promedio = (Number(parcial1) + Number(parcial2) + Number(parcial3)) / 3;

  await Calificacion.create({
    alumno,
    profesor: req.session.user._id,
    materia,
    parcial1,
    parcial2,
    parcial3,
    promedio
  });

  res.redirect("/portal_profesor");
}

export async function verCalificacionesAlumno(idAlumno) {
  try {
    return await Calificacion.find({ alumno: idAlumno })
      .populate("profesor", "nombre_usu")
      .populate("materia", "nombre_mat");
  } catch (err) {
    console.error("Error al obtener calificaciones:", err);
    throw err;
  }
}