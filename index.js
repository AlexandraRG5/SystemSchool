import express from 'express';
import rutas from './rutas/rutas.js';
import session from "express-session";
import { conectarDB } from './BD/conectar.js';

const app = express();

// NECESARIO PARA QUE req.body FUNCIONE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// SESIÓN
app.use(session({
  secret: "clave-super-segura",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));

// VISTAS
app.set("view engine", "ejs");
app.set("views", "./views");

// ARCHIVOS ESTÁTICOS
app.use(express.static("public"));

// RUTAS
app.use("/", rutas);

// ERROR 404
app.use((req, res) => {
  res.status(404).render("404");
});

// CONEXIÓN BD + SERVIDOR
conectarDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Servidor en http://localhost:" + PORT);
});
