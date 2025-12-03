import mongoose from "mongoose";

export async function conectarDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/proyect");
    console.log("Conexión establecida con MongoDB");
  } catch (err) {
    console.error("Error al conectar a MongoDB:", err);
  }
}

conectarDB();