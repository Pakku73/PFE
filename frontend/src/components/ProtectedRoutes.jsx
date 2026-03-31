
// export default ProtectedRoute
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children, roles = [] }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" />;

  if (roles.length) {
    // Vérifier rôle via jwt_decode
    const decoded = jwtDecode(token);
    const userRoles = decoded.roles || [];
    if (!roles.some((r) => userRoles.includes(r))) {
      return <Navigate to="/" />;
    }
  }

  return children;
}