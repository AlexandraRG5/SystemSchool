import mongoose from "mongoose";

const CalificacionSchema = new mongoose.Schema({
  alumno: {type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true},
  profesor: {type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true},
  materia: {type: mongoose.Schema.Types.ObjectId, ref: "Materia", required: true},
  parcial1: { type: Number, required: true },
  parcial2: { type: Number, required: true },
  parcial3: { type: Number, required: true },
  promedio: { type: Number, required: true }
});

const Calificacion = mongoose.model("Calificacion", CalificacionSchema);

export async function crearCalificacion(data) {
  try {
    const promedio = (data.parcial1 + data.parcial2 + data.parcial3) / 3;

    const nuevaCalificacion = await Calificacion.create({
      alumno: data.alumno,
      profesor: data.profesor,
      materia: data.materia,
      parcial1: data.parcial1,
      parcial2: data.parcial2,
      parcial3: data.parcial3,
      promedio
    });

    console.log("✔ Calificación registrada correctamente");
    return nuevaCalificacion;

  } catch (err) {
    console.error("❌ Error al crear calificación:", err);
    throw err;
  }
}

export async function verCalificacionesAlumno(idAlumno) {
  return await Calificacion.find({ alumno: idAlumno }).populate("profesor", "nombre_usu").populate("materia", "nombre_mat");
}

export async function verCalificacionesProfesor(idProfesor) {
  return await Calificacion.find({ profesor: idProfesor }).populate("alumno", "nombre_usu").populate("materia", "nombre_mat");
}

export async function editarCalificacion(data) {
  const promedio = (data.parcial1 + data.parcial2 + data.parcial3) / 3;

  return await Calificacion.findByIdAndUpdate(
    data.id,
    {
      parcial1: data.parcial1,
      parcial2: data.parcial2,
      parcial3: data.parcial3,
      promedio
    },
    { new: true }
  );
}
export default Calificacion;
