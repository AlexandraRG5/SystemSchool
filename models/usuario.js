import mongoose from "mongoose"

const UsuarioSchema = new mongoose.Schema({
  id_usu: { type: mongoose.Schema.Types.ObjectId, auto: true },
  nombre_usu: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  contraseña: { type: String, required: true },
  rol: { type: String, enum: ['Profesor', 'Alumno', 'Administrador'], default: 'Alumno' },
  foto: {type: String, default: null},
});

export default mongoose.model('Usuario', UsuarioSchema);
