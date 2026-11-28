import { Navigate, Outlet } from "react-router-dom";
import { BACKEND_AKTIF } from "../api/konfigurasi";

function ProtectedRoute() {
  const namaToken =
    BACKEND_AKTIF === "fiber" ? "token_fiber" : "token";

  const token = sessionStorage.getItem(namaToken);

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
