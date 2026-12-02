
import { Navigate, Outlet } from "react-router";

const PublicRoutes = () => {
  const isLogged = localStorage.getItem("isLogged") === "true";

  return isLogged ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoutes;
