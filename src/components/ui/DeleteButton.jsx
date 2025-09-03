import { useState } from "react";
import { deleteBook } from "../../services/books";

export default function DeleteButton({ bookId, onDelete }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const confirm = window.confirm("¿Seguro que deseas eliminar este libro?");
    if (!confirm) return;

    setLoading(true);
    try {
      await deleteBook(bookId);
      onDelete?.(); // Callback para actualizar la lista
    } catch (error) {
      alert("Error al eliminar el libro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      aria-label="Eliminar libro"
      role="button"
      className={`px-3 py-1 text-sm rounded-md border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 ease-in-out ${
        loading ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {loading ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
