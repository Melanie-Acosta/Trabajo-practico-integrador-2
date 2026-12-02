
import { useState } from "react";
import { useNavigate } from "react-router";
import useForm from "../hooks/useForm";

const RegisterPage = () => {
  const {
    formData,
    handleInputChange,
    handleReset,
  } = useForm({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    biography: "",
    avatar_url: "",
    birth_date: "",
  });

  const navigate = useNavigate();

  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setErrors([]);

      const datosRegistro = { ...formData };

      // Los campos opcionales vacíos no se envían.
      ["biography", "avatar_url", "birth_date"].forEach((campo) => {
        if (!datosRegistro[campo]) {
          delete datosRegistro[campo];
        }
      });

      const response = await fetch(
        "http://localhost:3005/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(datosRegistro),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        const mensajes = result.errors
          ? result.errors.map((error) => error.msg)
          : [result.message || "Error al registrar el usuario"];

        setErrors(mensajes);
        return;
      }

      handleReset();
      navigate("/login");
    } catch (error) {
      setErrors([error.message || "No se pudo conectar con el servidor"]);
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
          Crear cuenta
        </h1>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Nombre de usuario</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Correo electrónico</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Contraseña</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Nombre</label>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Apellido</label>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Biografía (opcional)</label>
          <textarea
            name="biography"
            value={formData.biography}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
            rows="3"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            URL del avatar (opcional)
          </label>
          <input
            type="url"
            name="avatar_url"
            value={formData.avatar_url}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Fecha de nacimiento (opcional)
          </label>
          <input
            type="date"
            name="birth_date"
            value={formData.birth_date}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {errors.length > 0 && (
          <div className="text-red-600 text-sm mb-4">
            {errors.map((error, index) => (
              <p key={index}>{error}</p>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Registrando..." : "Registrarme"}
        </button>
      </form>
    </main>
  );
};

export default RegisterPage;
