import { Router } from "express";
import multer from "multer";
import { crearMateria, mostrarMaterias, buscarMateriaPorId, editarMateria, borrarMateria, asignarMateriaProfesor, verMateriasProfesor } from "../BD/materiaBD.js";
import { crearCalificacion, mostrarCalificaciones, buscarCalificacionPorId, editarCalificacion, borrarCalificacion, asignarCalificacion, verCalificacionesAlumno } from "../BD/calificacionBD.js";
import { crearUsuario, mostrarUsuarios, buscarUsuarioPorId, editarUsuario, borrarUsuario, mostrarUsuariosPorRol, cambiarRol, editarPerfil } from "../BD/usuarioBD.js";
import { mostrarInicio, iniciarSesion } from "../models/inicio.js";
import { protegerRuta } from "../seguridad.js";

const router = Router();

router.get("/", (req, res) => {
  res.render("index");
});

router.get("/portales/inicio_de_sesion", mostrarInicio);
router.post("/login", async (req, res) => {
  console.log("REQ BODY:", req.body);

  const user = await iniciarSesion(req, res);

  if (!user) {
    return res.render("inicio_de_sesion", { error: "Credenciales incorrectas" });
  }
  req.session.user = {
    id: user._id,
    nombre: user.nombre_usu,
    rol: user.rol,
    email: user.email
  };
  if (user.rol === "Alumno") {
    return res.redirect("/portales/portal_estudiante");
  }

  return res.redirect(`/portales/portal_${user.rol.toLowerCase()}`);
});

router.get("/portales/portal_administrador", protegerRuta("Administrador"), async (req, res) => {
  try {
    const profesores = await mostrarUsuariosPorRol("Profesor");
    const alumnos = await mostrarUsuariosPorRol("Alumno");
    const materias = await mostrarMaterias();
    const calificaciones = await mostrarCalificaciones();

    res.render("portales/portal_administrador", {
      usuario: req.session.user,
      titulo: "Portal del Administrador",
      profesores,
      alumnos,
      materias,
      calificaciones,
    });
  } catch (err) {
    console.error("Error al cargar portal administrador:", err);
    res.status(500).send("Error al cargar portal administrador");
  }
});

router.get("/portales/portal_estudiante", protegerRuta("Alumno"), async (req, res) => {
  try {
    const idAlumno = req.session.user.id;
    const calificaciones = await verCalificacionesAlumno(idAlumno);
    res.render("portales/portal_estudiante", { usuario: req.session.user, titulo: "Portal del Estudiante", calificaciones });
  } catch (err) {
    console.error("Error al obtener calificaciones:", err);
    res.status(500).send("Error al cargar portal del estudiante");
  }
});

router.get("/portales/portal_profesor", protegerRuta("Profesor"), async (req, res) => {
  try {
    const materias = await mostrarMaterias();
    const calificaciones = await mostrarCalificaciones(req.session.user.id);
    const alumnos = await mostrarUsuariosPorRol("Alumno");
    res.render("portales/portal_profesor", { usuario: req.session.user, titulo: "Portal del Profesor", materias, calificaciones, alumnos });
  } catch (err) {
    console.error("Error al cargar portal del profesor:", err);
    res.status(500).send("Error al cargar portal del profesor");
  }
});

const upload = multer({ dest: "uploads/" });
router.post("/usuario/:id/editar", upload.single("foto"), editarPerfil);

router.post("/admin/asignar-materia", asignarMateriaProfesor);

router.post("/profesor/calificar", protegerRuta("Profesor"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("SESION:", req.session.user);
    const { alumno, materia, parcial1, parcial2, parcial3 } = req.body;

    await crearCalificacion({
      alumno,
      materia,
      profesor: req.session.user.id,
      parcial1: Number(parcial1),
      parcial2: Number(parcial2),
      parcial3: Number(parcial3)
    });

    res.redirect("/portales/portal_profesor");

  } catch (err) {
    console.error("Error al asignar calificación:", err);
    res.status(500).send("Error al asignar calificación");
  }
});

router.post("/profesor/calificar/:id", editarCalificacion);

router.get("/alumno/calificaciones",  verCalificacionesAlumno);

router.post("/admin/cambiar-rol", cambiarRol);

router.get("/profesor/materias", verMateriasProfesor);

router.post("/admin/add-usuario", (req, res) => {
  const { nombre_usu, email, contraseña, rol } = req.body;
  crearUsuario({ nombre_usu, email, contraseña, rol });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/update-usuario", (req, res) => {
  const { id, nombre_usu, email, contraseña, rol } = req.body;
  editarUsuario({ id, nombre_usu, email, contraseña, rol });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-usuario", (req, res) => {
  const { id } = req.body;
  borrarUsuario(id);
  res.redirect("/portales/portal_administrador");
});

//RUTA DE EDITAR PERFIL
router.get("/editar_perfil",(req,res) =>{
  if (!req.session.user) {
        return res.redirect("/portales/inicio_de_sesion");
    }

    res.render("portales/editar_perfil", {
        usuario: req.session.user
    });
});
//
router.post("/admin/add-materia", (req, res) => {
  const { nombre_mat } = req.body;
  crearMateria({ nombre_mat });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/update-materia", (req, res) => {
  const { id, nombre_mat } = req.body;
  editarMateria({ id, nombre_mat });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-materia", (req, res) => {
  const { id } = req.body;
  borrarMateria(id);
  res.redirect("/portales/portal_administrador");
});

router.post("/admin/add-calificacion", async (req, res) => {
  try {
    const { alumno, materia, parcial1, parcial2, parcial3 } = req.body;

    await crearCalificacion({
      alumno,
      profesor: req.session.user.id,  // EL PROFESOR ES EL QUE ESTÁ LOGGEADO
      materia,
      parcial1: Number(parcial1),
      parcial2: Number(parcial2),
      parcial3: Number(parcial3)
    });

    res.redirect("/portales/portal_administrador");
  } catch (err) {
    console.error("Error al agregar calificación:", err);
    res.status(500).send("Error al agregar calificación");
  }
});

router.post("/admin/update-calificacion", (req, res) => {
  const { id, parcial1, parcial2, parcial3 } = req.body;
  editarCalificacion({
    id,
    parcial1: Number(parcial1),
    parcial2: Number(parcial2),
    parcial3: Number(parcial3)
  });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-calificacion", (req, res) => {
  const { id } = req.body;
  borrarCalificacion(id);
  res.redirect("/portales/portal_administrador");
});

export default router;
