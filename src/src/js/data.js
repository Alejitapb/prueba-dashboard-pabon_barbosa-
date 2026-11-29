/**
 * Acceso a datos. Si en el futuro hay una API, solo se cambia este módulo.
 * La ruta es relativa a index.html y requiere un servidor local.
 */
export async function cargarCitas() {
  const respuesta = await fetch('./data/citas.json');
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al cargar las citas`);
  return respuesta.json();
}