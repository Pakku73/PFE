export const requirePermission = (permissionName) => (req, res, next) => {
  if (!req.user?.permissions?.includes(permissionName)) {
    return res.status(403).json({ error: 'Accès refusé : permission manquante' });
  }
  next();
};