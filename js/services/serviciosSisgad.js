export async function serviciosSisgad(servicio) {
  const response = await fetch('Servicios2json.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
    },
    body: new URLSearchParams({ srv: servicio })
  });

  if (!response.ok) {
    throw new Error('Error en el servidor');
  }
  const data = await response.json();
  return data;
}
