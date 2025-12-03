import Usuario from "../models/usuario.js";

export const mostrarInicio = (req, res) => {
  res.render("portales/inicio_de_sesion", { error: null });
};

export const iniciarSesion = async (req) => {
  const { email, contraseña } = req.body;

  console.log("------------ LOGIN DEBUG ------------");
  console.log("Email recibido:", email);
  console.log("Contraseña recibida:", contraseña);

  const user = await Usuario.findOne({ email });

  console.log("Usuario encontrado en BD:", user);

  if (!user) {
    console.log("Usuario no existe");
    return null;
  }

  if (user.contraseña !== contraseña) {
    console.log("Contraseña incorrecta");
    return null;
  }

  console.log("Login exitoso");

  return user;
};
