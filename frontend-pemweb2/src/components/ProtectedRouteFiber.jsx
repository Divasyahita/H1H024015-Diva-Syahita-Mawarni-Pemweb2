
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRouteFiber() {
  const token = sessionStorage.getItem("token_fiber");

  if (!token) {
    return <Navigate to="/login-fiber" replace />;
  }

  return <Outlet />;
}

export default ProtectedRouteFiber;
