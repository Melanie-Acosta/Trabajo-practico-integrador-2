import { useState } from "react";
import { Link, useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:3005/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Error al cerrar sesión");
      }

      localStorage.removeItem("isLogged");

      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Mi Blog
        </Link>

        <button
          onClick={handleLogout}
          disabled={isLoading}
          className="hover:text-gray-300 disabled:opacity-50"
        >
          {isLoading ? "Cerrando sesión..." : "Cerrar sesión"}
        </button>
      </div>

      {error && (
        <p className="text-red-300 text-sm mt-2 text-center">
          {error}
        </p>
      )}
    </nav>
  );
};

export default Navbar;