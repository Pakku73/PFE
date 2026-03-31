export const requireRole = (roleName) => (req, res, next) => {
  if (!req.user?.roles?.includes(roleName)) {
    return res.status(403).json({ error: 'Accès refusé : rôle manquant' });
  }
  next();
};