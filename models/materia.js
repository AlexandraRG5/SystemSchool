import mongoose from "mongoose"

const MateriaSchema = new mongoose.Schema({
  //id_mat: { type: mongoose.Schema.Types.ObjectId, required: true},
  nombre_mat : { type: String, required: true },
  profesor: {type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: false},
});

export default mongoose.model('Materia', MateriaSchema);
