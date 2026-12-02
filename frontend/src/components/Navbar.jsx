
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Mi Blog
        </Link>

        <div className="flex gap-4">
          <Link to="/login" className="hover:text-gray-300">
            Iniciar sesión
          </Link>

          <Link to="/register" className="hover:text-gray-300">
            Registrarse
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
