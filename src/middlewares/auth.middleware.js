export const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (token !== "123ABC") {
    return res.status(403).json({ message: "No autorizado" });
  }

  next();
};