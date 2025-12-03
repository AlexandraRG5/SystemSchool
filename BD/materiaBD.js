import Materia from "../models/materia.js";

//const Materia = require("../models/materia.js");

export function crearMateria({ nombre_mat }) {
  try {
    const materiaObj = new Materia({ nombre_mat });
    materiaObj.save();
    console.log("Materia registrada en MongoDB");
  } catch (err) {
    console.log("Error al guardar materia: " + err);
  }
}

export async function mostrarMaterias() {
  try {
    const materias = await Materia.find();
    return materias;
  } catch (err) {
    console.log("Error al obtener materias: " + err);
  }
}

export async function buscarMateriaPorId(id) {
  try {
    const materia = await Materia.findById(id);
    return materia;
  } catch (err) {
    console.log("Error al buscar materia: " + err);
  }
}

export async function editarMateria({ id, nombre_mat }) {
  try {
    const respuesta = await Materia.findByIdAndUpdate(id, {
      nombre_mat
    });
    return respuesta;
  } catch (err) {
    console.log("Error al editar materia: " + err);
  }
}

export async function borrarMateria(id) {
  try {
    const respuesta = await Materia.findByIdAndDelete(id);
    return respuesta;
  } catch (err) {
    console.log("Error al borrar materia: " + err);
  }
}

export const asignarMateriaProfesor = async (req, res) => {
  const { id_materia, id_profesor } = req.body;

  await Materia.findByIdAndUpdate(id_materia, {
    profesor: id_profesor
  });

  res.redirect("/portal_administrador");
}

export async function verMateriasProfesor(idProfesor) {
  try {
    return await Materia.find({ profesor: idProfesor });
  } catch (error) {
    console.error("Error en verMateriasProfesor:", error);
    return [];
  }
}
