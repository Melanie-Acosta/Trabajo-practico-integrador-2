
import { useState } from "react";
import { useNavigate } from "react-router";
import useForm from "../hooks/useForm";

const LoginPage = () => {
  const { formData, handleInputChange } = useForm({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:3005/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Error al iniciar sesión");
      }

      localStorage.setItem("isLogged", "true");

      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Iniciar sesión
        </h1>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Nombre de usuario
          </label>

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            placeholder="Ingresá tu nombre de usuario"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Contraseña
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            placeholder="Ingresá tu contraseña"
            required
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
};

export default LoginPage;
