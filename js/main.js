// Obtener la fecha actual del sistema del usuario
const hoy = new Date();

// Extraer día, mes (sumamos 1 porque enero es 0) y año con dos cifras mínimas
const dia = String(hoy.getDate()).padStart(2, '0');
const mes = String(hoy.getMonth() + 1).padStart(2, '0');
const anio = hoy.getFullYear();

// Formatear como DD-MM-AAAA (ej. 15-12-2026)
const fechaFormateada = `${dia}-${mes}-${anio}`;

// Escribir la fecha dentro de la etiqueta <time id="fecha-actual">
const elementoFecha = document.getElementById('fecha-actual');
if (elementoFecha) {
  elementoFecha.textContent = fechaFormateada;
  elementoFecha.setAttribute('datetime', `${anio}-${mes}-${dia}`);
}