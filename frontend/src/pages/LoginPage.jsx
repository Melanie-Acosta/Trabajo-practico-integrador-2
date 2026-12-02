
import useForm from "../hooks/useForm";

const LoginPage = () => {
  const { formData, handleInputChange } = useForm({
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
          Iniciar sesión
        </h1>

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
          Ingresar
        </button>
      </form>
    </main>
  );
};

export default LoginPage;