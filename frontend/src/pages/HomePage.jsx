
import useFetch from "../hooks/useFetch";

const HomePage = () => {
  const {
    data,
    isLoading,
    error,
  } = useFetch("http://localhost:3005/api/articles");

  if (isLoading) {
    return (
      <p className="text-center mt-10">
        Cargando artículos...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-600 mt-10">
        Error al cargar los artículos: {error}
      </p>
    );
  }

  const articulos = data?.articulos || [];

  if (articulos.length === 0) {
    return (
      <p className="text-center mt-10">
        No hay artículos publicados.
      </p>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Blog Personal
      </h1>

      <section className="grid gap-6">
        {articulos.map((articulo) => (
          <article
            key={articulo.id}
            className="bg-white p-6 rounded-lg shadow"
          >
            <h2 className="text-xl font-bold mb-2">
              {articulo.title}
            </h2>

            <p className="text-gray-600 mb-3">
              {articulo.excerpt}
            </p>

            <p className="text-sm text-gray-500">
              Autor: {articulo.author?.username || "Desconocido"}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
};

export default HomePage;
