export const protegerRuta = (rolPermitido) => {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    if (rolPermitido && req.session.user.rol !== rolPermitido) {
      return res.status(403).send("No tienes permiso para ver esta página");
    }

    next();
  };
};