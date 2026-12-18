// Obtener la fecha actual del sistema del usuario
const hoy = new Date();

// Extraer día, mes (sumamos 1 porque enero es 0) y año con dos cifras mínimas
const dia = String(hoy.getDate()).padStart(2, '0');
const mes = String(hoy.getMonth() + 1).padStart(2, '0');
const anio = hoy.getFullYear();

// Formatear fecha
const fechaFormateada = `${dia}-${mes}-${anio}`;

// Escribir la fecha dentro de la etiqueta <time id="fecha-actual">
const elementoFecha = document.getElementById('fecha-actual');
if (elementoFecha) {
  elementoFecha.textContent = fechaFormateada;
  elementoFecha.setAttribute('datetime', `${anio}-${mes}-${dia}`);
}
// Cortinilla suave en el bloque de Generaciones (solo una abierta a la vez)
const tarjetasGeneracion = document.querySelectorAll('.tarjeta-generacion');

tarjetasGeneracion.forEach((tarjeta) => {
  const botonCabecera = tarjeta.querySelector('.cabecera-generacion');
  if (!botonCabecera) return;

  botonCabecera.addEventListener('click', () => {
    const estabaAbierta = tarjeta.classList.contains('abierta');

    // Cierra todas las generaciones primero
    tarjetasGeneracion.forEach((otra) => {
      otra.classList.remove('abierta');
      const otroBoton = otra.querySelector('.cabecera-generacion');
      if (otroBoton) otroBoton.setAttribute('aria-expanded', 'false');
    });

    // Si estaba cerrada, la despliega suavemente
    if (!estabaAbierta) {
      tarjeta.classList.add('abierta');
      botonCabecera.setAttribute('aria-expanded', 'true');
    }
  });
});
// Validación personalizada del formulario de participación para los foros ("Cuéntanos algo")
const formularioForo = document.getElementById('formulario-foro');

if (formularioForo) {
  const selectSistema = document.getElementById('sistema-favorito');
  const inputNombre = document.getElementById('nombre-usuario');
  const inputEmail = document.getElementById('email-usuario');
  const textareaComentario = document.getElementById('comentario-usuario');
  const estadoFormulario = document.getElementById('estado-formulario');

  const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Marca un campo como válido o inválido visualmente y para lectores de pantalla
  const marcarEstadoCampo = (campo, esValido) => {
    campo.classList.remove('campo-error', 'campo-valido');
    campo.classList.add(esValido ? 'campo-valido' : 'campo-error');
    campo.setAttribute('aria-invalid', String(!esValido));
  };

  // Limpia los estilos de validación mientras el usuario corrige cada campo
  [selectSistema, inputNombre, inputEmail, textareaComentario].forEach((campo) => {
    campo.addEventListener('input', () => {
      campo.classList.remove('campo-error', 'campo-valido');
      campo.removeAttribute('aria-invalid');
    });
  });

  formularioForo.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const sistemaValor = selectSistema.value.trim();
    const nombreValor = inputNombre.value.trim();
    const emailValor = inputEmail.value.trim();
    const comentarioValor = textareaComentario.value.trim();

    const errores = [];

    // 1. Validar sistema favorito
    if (sistemaValor === '') {
      marcarEstadoCampo(selectSistema, false);
      errores.push('selecciona tu sistema favorito');
    } else {
      marcarEstadoCampo(selectSistema, true);
    }

    // 2. Validar nombre (mínimo 2 caracteres)
    if (nombreValor.length < 2) {
      marcarEstadoCampo(inputNombre, false);
      errores.push('introduce un nombre válido (mínimo 2 caracteres)');
    } else {
      marcarEstadoCampo(inputNombre, true);
    }

    // 3. Validar formato de correo electrónico
    if (!expresionEmail.test(emailValor)) {
      marcarEstadoCampo(inputEmail, false);
      errores.push('introduce un correo electrónico válido');
    } else {
      marcarEstadoCampo(inputEmail, true);
    }

    // 4. Validar comentario (mínimo 10 caracteres)
    if (comentarioValor.length < 10) {
      marcarEstadoCampo(textareaComentario, false);
      errores.push('escribe un comentario de al menos 10 caracteres');
    } else {
      marcarEstadoCampo(textareaComentario, true);
    }

    // Mostrar resultado de la validación
    estadoFormulario.classList.remove('error', 'exito');

    if (errores.length > 0) {
      estadoFormulario.classList.add('error');
      estadoFormulario.textContent = `Revisa el formulario: ${errores[0]}.`;

      const primerCampoConError = formularioForo.querySelector('.campo-error');
      if (primerCampoConError) primerCampoConError.focus();
      return;
    }

    // Envío válido: aviso hacia la futura sección de foros
    estadoFormulario.classList.add('exito');
    estadoFormulario.textContent = `¡Gracias, ${nombreValor}! Tu mensaje sobre ${sistemaValor} ha quedado registrado y se publicará en la sección de Foros cuando esté activa.`;

    formularioForo.reset();
    [selectSistema, inputNombre, inputEmail, textareaComentario].forEach((campo) => {
      campo.classList.remove('campo-error', 'campo-valido');
      campo.removeAttribute('aria-invalid');
    });
  });
}
// Modo oscuro adaptativo y cambio de icono de bombilla
const botonCambiarTema = document.getElementById('boton-cambiar-tema');
const iconoBombilla = document.getElementById('icono-bombilla');

if (botonCambiarTema && iconoBombilla) {
  const RUTA_BOMBILLA_OFF = './assets/bombilla-off.webp';
  const RUTA_BOMBILLA_ON = './assets/bombilla-on.webp';

  const aplicarTema = (esOscuro) => {
    document.body.classList.toggle('dark-mode', esOscuro);
    botonCambiarTema.setAttribute('aria-pressed', String(esOscuro));
    botonCambiarTema.setAttribute(
      'aria-label',
      esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );

    iconoBombilla.src = esOscuro ? RUTA_BOMBILLA_ON : RUTA_BOMBILLA_OFF;
    iconoBombilla.alt = esOscuro ? 'Bombilla encendida (modo oscuro activo)' : 'Bombilla apagada (modo claro activo)';
  };

  // Detecta preferencia guardada o, si no existe, la configuración oscura del sistema operativo
  const temaGuardado = localStorage.getItem('retroworld-tema');
  const prefiereOscuroSistema = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const iniciarOscuro = temaGuardado ? temaGuardado === 'oscuro' : prefiereOscuroSistema;

  aplicarTema(iniciarOscuro);

  // Alterna manualmente al pulsar la bombilla
  botonCambiarTema.addEventListener('click', () => {
    const activarOscuro = !document.body.classList.contains('dark-mode');
    aplicarTema(activarOscuro);
    localStorage.setItem('retroworld-tema', activarOscuro ? 'oscuro' : 'claro');
  });
}
// Ajuste dinámico del tamaño de fuente (A- y A+)
const botonReducirFuente = document.getElementById('boton-reducir-fuente');
const botonAumentarFuente = document.getElementById('boton-aumentar-fuente');
const botonResetFuente = document.getElementById('boton-reset-fuente');

if (botonReducirFuente && botonAumentarFuente) {
  const PASO_FUENTE = 6.25; // Equivale a +/- 1px sobre base de 16px
  const MIN_DESPLAZAMIENTO = -12.5; // 2 pasos hacia abajo
  const MAX_DESPLAZAMIENTO = 31.25; // 3 pasos hacia arriba

  // Recupera el ajuste guardado o empieza en 0
  let desplazamiento = Number(localStorage.getItem('retroworld-fuente-offset')) || 0;

  const obtenerBasePorPantalla = () =>
    window.matchMedia('(min-width: 64rem)').matches ? 75 : 100;

  const aplicarTamanoFuente = () => {
    const porcentajeFinal = obtenerBasePorPantalla() + desplazamiento;
    document.documentElement.style.fontSize = `${porcentajeFinal}%`;

    // Deshabilita visualmente el botón cuando se alcanza el límite mínimo o máximo
    botonReducirFuente.disabled = desplazamiento <= MIN_DESPLAZAMIENTO;
    botonAumentarFuente.disabled = desplazamiento >= MAX_DESPLAZAMIENTO;
    botonResetFuente.disabled = desplazamiento === 0;

    botonReducirFuente.style.opacity = botonReducirFuente.disabled ? '0.45' : '1';
    botonAumentarFuente.style.opacity = botonAumentarFuente.disabled ? '0.45' : '1';
    botonResetFuente.style.opacity = botonResetFuente.disabled ? '0.45' : '1';
  };

  aplicarTamanoFuente();

  botonReducirFuente.addEventListener('click', () => {
    if (desplazamiento > MIN_DESPLAZAMIENTO) {
      desplazamiento -= PASO_FUENTE;
      localStorage.setItem('retroworld-fuente-offset', String(desplazamiento));
      aplicarTamanoFuente();
    }
  });

  botonAumentarFuente.addEventListener('click', () => {
    if (desplazamiento < MAX_DESPLAZAMIENTO) {
      desplazamiento += PASO_FUENTE;
      localStorage.setItem('retroworld-fuente-offset', String(desplazamiento));
      aplicarTamanoFuente();
    }
  });

  botonResetFuente.addEventListener('click', () => {
    desplazamiento = 0;
    localStorage.removeItem('retroworld-fuente-offset');
    aplicarTamanoFuente();
  });

  // Recalcula si el usuario redimensiona entre móvil y escritorio
  window.addEventListener('resize', aplicarTamanoFuente);
}

// INTEGRACIÓN CON API (RAWG) Y CONTROL DEL CARRUSEL

const RAWG_API_KEY = 'be56627feeb84bc98e4a2e3d72db38b5';
const RAWG_BASE_URL = 'https://api.rawg.io/api';

const PLATAFORMAS_RAWG = {
  // 2ª Generación
  'atari 2600': 23,
  'magnavox': null,          
  'intellivision': null,     
  'colecovision': null,      
  'atari 5200': 31,
  'vectrex': null,           

  // 3ª Generación
  'sega sg 1000': null,      
  'nes/famicom': 49,
  'master system': 74,
  'atari 7800': 28,

  // 4ª Generación
  'pc engine': null,
  'megadrive': 167,
  'neo geo': 12,
  'super famicom': 79,
  'snes/super famicom': 79,
  'philips cd-i': null,
  'mega cd': 119,

  // 5ª Generación
  'amiga cd32': 114,
  '3do': 111,
  'sega 32x': 117,
  'sega saturn': 107,
  'playstation': 27,
  'pc-fx': null,             
  'apple bandai pippin': null 
};

const COMPANIAS_CONSOLAS = {
  // 2ª Generación
  'atari 2600': 'Atari',
  'magnavox': 'Magnavox',
  'intellivision': 'Mattel Electronics',
  'colecovision': 'Coleco',
  'atari 5200': 'Atari',
  'vectrex': 'General Consumer Electronics',

  // 3ª Generación
  'sega sg 1000': 'Sega',
  'nes/famicom': 'Nintendo',
  'master system': 'Sega',
  'atari 7800': 'Atari',

  // 4ª Generación
  'pc engine': 'NEC / Hudson Soft',
  'megadrive': 'Sega',
  'neo geo': 'SNK',
  'super famicom': 'Nintendo',
  'snes/super famicom': 'Nintendo',
  'philips cd-i': 'Philips',
  'mega cd': 'Sega',

  // 5ª Generación
  'amiga cd32': 'Commodore',
  '3do': 'The 3DO Company',
  'sega 32x': 'Sega',
  'sega saturn': 'Sega',
  'playstation': 'Sony',
  'pc-fx': 'NEC',
  'apple bandai pippin': 'Apple / Bandai'
};
const FOTOS_CONSOLAS_LOCALES = {
  // 2ª Generación
  'atari 2600': './assets/Atari-2600.jpg',
  'magnavox': './assets/Magnavox-Odyssey.jpg',
  'intellivision': './assets/Intellivision.jpg',
  'colecovision': './assets/ColecoVision.jpg',
  'atari 5200': './assets/Atari-5200.jpg',
  'vectrex': './assets/Vectrex-Console.jpg',

  // 3ª Generación
  'sega sg 1000': './assets/Sega-SG-1000.jpg',
  'nes/famicom': './assets/NES.jpg',
  'master system': './assets/Sega-Master-System.png',
  'atari 7800': './assets/Atari-7800.jpg',

  // 4ª Generación
  'pc engine': './assets/PC_Engine.jpg',
  'megadrive': './assets/megadrive-ficha.webp',
  'neo geo': './assets/Neo-Geo-AES.jpg',
  'super famicom': './assets/Nintendo-Super.jpg',
  'snes/super famicom': './assets/Nintendo-Super.jpg',
  'philips cd-i': './assets/Philips-CDi.jpg',
  'mega cd': './assets/Sega-CD.jpg',

  // 5ª Generación
  'amiga cd32': './assets/Amiga-CD32.jpg',
  '3do': './assets/3DO.jpg',
  'sega 32x': './assets/32X.jpg',
  'sega saturn': './assets/Sega-Saturn-Console.jpg',
  'playstation': './assets/PSX.jpg',
  'pc-fx': './assets/NEC-PC-FX.jpg',
  'apple bandai pippin': './assets/Pippin.jpg'
};

const pistaCarrusel = document.getElementById('pista-carrusel');
const btnCarruselAnt = document.getElementById('carrusel-anterior');
const btnCarruselSig = document.getElementById('carrusel-siguiente');

const inputBuscarJuego = document.getElementById('buscar-juego');
const inputBuscarSistema = document.getElementById('buscar-sistema');
const seccionResultadosSistema = document.getElementById('resultados-sistema');
const tituloSistema = document.getElementById('titulo-sistema');
const listaJuegosSistema = document.getElementById('lista-juegos-sistema');

let imagenesCarrusel = [
  { url: './assets/dinamite-sc01.png', alt: 'Captura de pantalla 1 de Dynamite Headdy' },
  { url: './assets/dinamite-sc02.jpg', alt: 'Captura de pantalla 2 de Dynamite Headdy' }
];
let indiceCarrusel = 0;

function renderizarCarrusel() {
  if (!pistaCarrusel || imagenesCarrusel.length === 0) return;

  const esEscritorio = window.matchMedia('(min-width: 64rem)').matches;
  const visibles = esEscritorio ? Math.min(2, imagenesCarrusel.length) : 1;

  pistaCarrusel.innerHTML = '';

  for (let i = 0; i < visibles; i++) {
    const idx = (indiceCarrusel + i) % imagenesCarrusel.length;
    const item = imagenesCarrusel[idx];

    const img = document.createElement('img');
    img.src = item.url;
    img.alt = item.alt;
    img.loading = 'lazy';
    pistaCarrusel.appendChild(img);
  }
}

if (btnCarruselAnt && btnCarruselSig) {
  btnCarruselAnt.addEventListener('click', () => {
    if (imagenesCarrusel.length <= 1) return;
    indiceCarrusel = (indiceCarrusel - 1 + imagenesCarrusel.length) % imagenesCarrusel.length;
    renderizarCarrusel();
  });

  btnCarruselSig.addEventListener('click', () => {
    if (imagenesCarrusel.length <= 1) return;
    indiceCarrusel = (indiceCarrusel + 1) % imagenesCarrusel.length;
    renderizarCarrusel();
  });

  window.addEventListener('resize', renderizarCarrusel);
}
async function cargarCapturasEnCarrusel(juegoId, nombreJuego) {
  if (!pistaCarrusel) return;

  // 1. Estado de carga
  pistaCarrusel.innerHTML = '<p>Cargando capturas reales...</p>';

  try {
    const respuesta = await fetch(
      `${RAWG_BASE_URL}/games/${juegoId}/screenshots?key=${RAWG_API_KEY}`
    );

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (!datos.results || datos.results.length === 0) {
      pistaCarrusel.innerHTML = '<p>No se encontraron capturas para este juego.</p>';
      return;
    }

    imagenesCarrusel = datos.results.map((cap, index) => ({
      url: cap.image,
      alt: `Captura ${index + 1} de ${nombreJuego}`
    }));

    indiceCarrusel = 0;
    renderizarCarrusel();
  } catch (error) {
    // 2. manejo de errores
    console.error('Error al obtener capturas:', error);
    pistaCarrusel.innerHTML = '<p>No se pudieron cargar las imágenes desde la API. Revisa tu conexión o la clave.</p>';
  }
}

async function cargarFichaJuegoPorId(juegoId) {
  try {
    const resDetalle = await fetch(`${RAWG_BASE_URL}/games/${juegoId}?key=${RAWG_API_KEY}`);
    if (!resDetalle.ok) throw new Error('No se pudo obtener el detalle del juego');

    const detalle = await resDetalle.json();

    const elAnio = document.getElementById('dato-anio');
    const elSistema = document.getElementById('dato-sistema');
    const elGenero = document.getElementById('dato-genero');
    const elJugadores = document.getElementById('dato-jugadores');
    const elCompania = document.getElementById('dato-compania');
    const elMision = document.getElementById('texto-mision');
    const imgCapturaMenu = document.getElementById('captura-menu');
    const imgCaratulaFront = document.getElementById('caratula-frontal');

    if (elAnio) elAnio.textContent = detalle.released ? detalle.released.slice(0, 4) : 'Desconocido';
    if (elSistema) {
      elSistema.textContent = detalle.platforms?.map((p) => p.platform.name).slice(0, 2).join(' / ') || 'Retro';
    }
    if (elGenero) {
      elGenero.textContent = detalle.genres?.map((g) => g.name).join(' / ') || 'Arcade';
    }
    if (elJugadores) {
      const esMulti = detalle.tags?.some((t) => t.slug.includes('multiplayer'));
      elJugadores.textContent = esMulti ? '1-2' : '1';
    }
    if (elCompania) {
      const dev = detalle.developers?.[0]?.name || '';
      const pub = detalle.publishers?.[0]?.name || '';
      elCompania.textContent = [dev, pub].filter(Boolean).join(' / ') || 'N/D';
    }

    if (elMision) {
      const textoLimpio = (detalle.description_raw || 'Sin descripción disponible.')
        .split('\n')
        .filter((p) => p.trim().length > 0)
        .slice(0, 4);

      elMision.innerHTML = textoLimpio.map((parrafo) => `<p>${parrafo}</p>`).join('');
    }

    if (detalle.background_image) {
      if (imgCapturaMenu) {
        imgCapturaMenu.src = detalle.background_image;
        imgCapturaMenu.alt = `Captura principal de ${detalle.name}`;
      }
      if (imgCaratulaFront) {
        imgCaratulaFront.src = detalle.background_image;
        imgCaratulaFront.alt = `Portada de ${detalle.name}`;
      }
    }

    // Llama a la función para cargar las fotos reales en el carrusel
    await cargarCapturasEnCarrusel(juegoId, detalle.name);
  } catch (error) {
    console.error('Error al cargar juego desde la API:', error);
  }
}

async function buscarJuegoPorNombre(consulta) {
  if (!consulta.trim()) return;

  try {
    const url = `${RAWG_BASE_URL}/games?key=${RAWG_API_KEY}&search=${encodeURIComponent(consulta)}&page_size=1`;
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error('Error en la búsqueda de juegos');

    const datos = await respuesta.json();
    if (datos.results && datos.results.length > 0) {
      if (seccionResultadosSistema) seccionResultadosSistema.hidden = true;
      await cargarFichaJuegoPorId(datos.results[0].id);
    }
  } catch (error) {
    console.error('Error buscando juego:', error);
  }
}

async function buscarJuegosPorSistema(nombreSistema) {
    const entrada = nombreSistema.trim().toLowerCase();
    const clave =
    Object.keys(FOTOS_CONSOLAS_LOCALES).find(
    (k) => k === entrada || k.includes(entrada)
  ) || entrada;
    const platformId = PLATAFORMAS_RAWG[clave];

  // 1. Resetear el buscador de juego y ocultar siempre el menú desplegable de juegos
  if (inputBuscarJuego) inputBuscarJuego.value = '';
  if (seccionResultadosSistema) seccionResultadosSistema.hidden = true;
  if (listaJuegosSistema) listaJuegosSistema.innerHTML = '';

  // 2. Referencias DOM
  const elAnio = document.getElementById('dato-anio');
  const elSistema = document.getElementById('dato-sistema');
  const elGenero = document.getElementById('dato-genero');
  const elJugadores = document.getElementById('dato-jugadores');
  const elCompania = document.getElementById('dato-compania');
  const elMision = document.getElementById('texto-mision');
  const imgCapturaMenu = document.getElementById('captura-menu');
  const imgCaratulaFront = document.getElementById('caratula-frontal');

  const imgConsola = document.getElementById('imagen-consola');

  if (!platformId) {
    if (elAnio) elAnio.textContent = 'N/D';
    if (elSistema) elSistema.textContent = nombreSistema;
    if (elGenero) elGenero.textContent = 'Hardware retro';
    if (elJugadores) elJugadores.textContent = 'N/D';
    if (elCompania) elCompania.textContent = COMPANIAS_CONSOLAS[clave] || 'N/D';
    if (elMision) elMision.innerHTML = `<p>No hay ficha detallada de "${nombreSistema}" en RAWG todavía.</p>`;
    if (imgConsola && FOTOS_CONSOLAS_LOCALES[clave]) {
      imgConsola.src = FOTOS_CONSOLAS_LOCALES[clave];
      imgConsola.alt = `Consola ${nombreSistema}`;
    }
    return;
  }

  try {
    // 3. Consultar únicamente los datos de la consola
    const resPlat = await fetch(`${RAWG_BASE_URL}/platforms/${platformId}?key=${RAWG_API_KEY}`);
    if (!resPlat.ok) throw new Error(`Error HTTP ${resPlat.status}`);

    const plat = await resPlat.json();

    if (elAnio) elAnio.textContent = plat.year_start ? String(plat.year_start) : 'N/D';
    if (elSistema) elSistema.textContent = plat.name || nombreSistema;
    if (elGenero) elGenero.textContent = 'Hardware retro';
    if (elJugadores) elJugadores.textContent = plat.games_count ? `${plat.games_count} juegos` : 'N/D';
    if (elCompania) elCompania.textContent = COMPANIAS_CONSOLAS[clave] || 'N/D';

    // Rellena la sección MISIÓN con la historia de la consola
    if (elMision) {
      if (plat.description && plat.description.trim() !== '') {
        elMision.innerHTML = plat.description;
      } else {
        elMision.innerHTML = `<p>No hay una descripción detallada para ${plat.name || nombreSistema} en RAWG.</p>`;
      }
    }

   
    // Actualiza la caja de la foto con la imagen local de la consola
    if (imgConsola) {
      const urlFotoConsola = FOTOS_CONSOLAS_LOCALES[clave] || plat.image_background;
      if (urlFotoConsola) {
        imgConsola.src = urlFotoConsola;
        imgConsola.alt = `Consola ${plat.name || nombreSistema}`;
      }
    }
  } catch (error) {
    console.error('Error buscando sistema:', error);
    if (elMision) elMision.innerHTML = '<p>No se pudieron cargar los datos de la consola desde la API.</p>';
  }
}
// -------------------------
let temporizadorBusqueda;

if (inputBuscarJuego) {
  inputBuscarJuego.addEventListener('input', () => {
    clearTimeout(temporizadorBusqueda);
    const texto = inputBuscarJuego.value.trim();
    if (texto.length < 3) return;

    if (inputBuscarSistema) inputBuscarSistema.value = '';
    temporizadorBusqueda = setTimeout(() => buscarJuegoPorNombre(texto), 500);
  });
}

if (inputBuscarSistema) {
  inputBuscarSistema.addEventListener('input', () => {
    clearTimeout(temporizadorBusqueda);
    const texto = inputBuscarSistema.value.trim();
    if (texto.length < 3) return;

    if (inputBuscarJuego) inputBuscarJuego.value = '';
    temporizadorBusqueda = setTimeout(() => buscarJuegosPorSistema(texto), 500);
  });
}

document.querySelectorAll('[data-sistema]').forEach((botonConsola) => {
  botonConsola.addEventListener('click', () => {
    const sistema = botonConsola.getAttribute('data-sistema');
    if (sistema) {
      if (inputBuscarSistema) inputBuscarSistema.value = sistema;
      if (inputBuscarJuego) inputBuscarJuego.value = '';
      buscarJuegosPorSistema(sistema);
    }
  });
});

// Simulación de cambio de región (EU / USA / JAP)
const botonesRegion = document.querySelectorAll('.region-boton');

botonesRegion.forEach((boton) => {
  boton.addEventListener('click', () => {
    botonesRegion.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });

    boton.classList.add('active');
    boton.setAttribute('aria-pressed', 'true');
  });
});
// Seleccionar todo el texto al hacer doble clic en los buscadores
[inputBuscarJuego, inputBuscarSistema].forEach((input) => {
  if (!input) return;

  input.addEventListener('dblclick', () => {
    input.select();
  });
});