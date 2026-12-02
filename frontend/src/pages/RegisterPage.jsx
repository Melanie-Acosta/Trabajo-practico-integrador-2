
import useForm from "../hooks/useForm";

const RegisterPage = () => {
  const { formData, handleInputChange } = useForm({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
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
            placeholder="Ingresá tu nombre de usuario"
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
            placeholder="Ingresá tu correo"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">Contraseña</label>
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

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          Registrarme
        </button>
      </form>
    </main>
  );
};

export default RegisterPage;
