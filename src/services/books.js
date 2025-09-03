export async function deleteBook(id) {
  const res = await fetch(`http://localhost:3000/api/books/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("No se pudo eliminar el libro");
  }

  return await res.json();
}
