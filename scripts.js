/* ============================
   scripts.js  - comportamiento
   ============================ */

/* ---------- Fecha textual ---------- */
// Actualiza el texto de la fecha en el topbar
function actualizarFecha() {
  const meses = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SETIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
  const dias = ['DOMINGO','LUNES','MARTES','MIERCOLES','JUEVES','VIERNES','SABADO'];
  const d = new Date(); // crea objeto fecha actual
  const texto = dias[d.getDay()] + ', ' + d.getDate() + ' ' + meses[d.getMonth()] + ', ' + d.getFullYear();
  // coloca el texto en el elemento con id fechaTexto
  const el = document.getElementById('fechaTexto');
  if (el) el.textContent = texto;
}
// ejecuta al cargar
actualizarFecha();
// actualiza cada minuto (mantener sincronía)
setInterval(actualizarFecha, 60 * 1000);


/* ---------- Reloj analógico (canvas) ---------- */
// selecciona el canvas por id
const c = document.getElementById('clock');
// si no existe el canvas, evitamos errores
if (c && c.getContext) {
  const ctx = c.getContext('2d'); // contexto 2D
  const size = c.width = c.height = 72; // tamaño fijo

  // dibuja el reloj cada segundo
  function drawClock() {
    const now = new Date(); // hora actual
    const sec = now.getSeconds(); // segundos
    const min = now.getMinutes(); // minutos
    const hr  = now.getHours() % 12; // horas en formato 12h

    // limpiar canvas
    ctx.clearRect(0, 0, size, size);
    ctx.save(); // guardar estado
    ctx.translate(size / 2, size / 2); // mover origen al centro

    // dibujar círculo fondo
    ctx.beginPath();
    ctx.arc(0, 0, size / 2 - 2, 0, Math.PI * 2);
    ctx.fillStyle = '#f8f8f8';
    ctx.fill();

    // dibujar marcas de hora
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#333';
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(size / 2 - 8, 0);
      ctx.lineTo(size / 2 - 14, 0);
      ctx.stroke();
    }

    // dibujar manecilla de hora
    ctx.setTransform(1, 0, 0, 1, size / 2, size / 2);
    ctx.rotate(-Math.PI / 2 + (hr + min / 60) * Math.PI / 6);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#222';
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(size / 2 * 0.45, 0);
    ctx.stroke();

    // dibujar manecilla de minuto
    ctx.setTransform(1, 0, 0, 1, size / 2, size / 2);
    ctx.rotate(-Math.PI / 2 + (min + sec / 60) * Math.PI / 30);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#111';
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(size / 2 * 0.6, 0);
    ctx.stroke();

    // dibujar segundero
    ctx.setTransform(1, 0, 0, 1, size / 2, size / 2);
    ctx.rotate(-Math.PI / 2 + sec * Math.PI / 30);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#e02';
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(size / 2 * 0.66, 0);
    ctx.stroke();

    ctx.restore(); // restaurar estado

    // actualizar texto digital
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const horaTexto = document.getElementById('horaTexto');
    if (horaTexto) horaTexto.textContent = hh + ':' + mm + ':' + ss;
  }

  // arranca el reloj
  setInterval(drawClock, 1000);
  drawClock();
}


/* ---------- Slider hero (autoplay + prev/next) ---------- */
// selecciona slides y botones
const slides = document.querySelectorAll('.slide');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');

let slideIndex = 0; // índice actual
let slideTimer = null; // referencia al timer

// función para mostrar slide por índice
function showSlide(i) {
  // asegurar rango válido
  if (!slides || slides.length === 0) return;
  slides.forEach((s, idx) => {
    if (idx === i) {
      s.classList.add('active');
      s.setAttribute('aria-hidden', 'false');
    } else {
      s.classList.remove('active');
      s.setAttribute('aria-hidden', 'true');
    }
  });
}

// next slide
function nextSlide() {
  if (!slides || slides.length === 0) return;
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

// prev slide
function prevSlide() {
  if (!slides || slides.length === 0) return;
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
}

// iniciar autoplay y devolver función para reiniciarlo
function startAutoplay() {
  stopAutoplay(); // limpia si ya existía
  slideTimer = setInterval(nextSlide, 4000); // 4s por slide
}

// detener autoplay
function stopAutoplay() {
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
}

// enlazar botones con reinicio de timer
if (prevSlideBtn) {
  prevSlideBtn.addEventListener('click', () => {
    prevSlide();
    startAutoplay(); // reinicia autoplay al usar los botones
  });
}
if (nextSlideBtn) {
  nextSlideBtn.addEventListener('click', () => {
    nextSlide();
    startAutoplay(); // reinicia autoplay al usar los botones
  });
}

// arrancar
showSlide(slideIndex);
startAutoplay();

/* ---------- Reproductor de radio (streams array) ---------- */
// lista de streams (reemplaza las URLs por las tuyas)
const streams = [
  {
    title: 'Radio HGV - 98.5 F.M 1250 AM',
    url: 'https://stream.zeno.fm/3kvrtz7fmj0tv',
    cover: 'img/HGV.jpg'
  },
  
];

// obtener elementos del DOM
const audio = document.getElementById('radioStream');
const btnPlay = document.getElementById('btnPlay');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const volRange = document.getElementById('volRange');
const muteBtn = document.getElementById('muteBtn');
const trackTitle = document.getElementById('trackTitle');
const coverEl = document.getElementById('cover');

let current = 0; // índice de stream actual
// carga un stream por índice en el elemento audio
function cargarStream(i) {
  if (!audio) return;
  const s = streams[i];
  audio.src = s.url;
  audio.crossOrigin = 'anonymous';
  if (trackTitle) trackTitle.textContent = 'ESTAS ESCUCHANDO: ' + s.title;
  if (coverEl) coverEl.style.backgroundImage = "url('" + (s.cover || 'img/familia.jpg') + "')";
}

// intentar reproducir y actualizar botón play/pause
async function togglePlay() {
  if (!audio) return;
  if (audio.paused) {
    try {
      await audio.play();
      if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-pause-circle fa-2x"></i>';
    } catch (err) {
      // fallo por CORS/autoplay -> informar al usuario
      alert('No fue posible iniciar el stream. Prueba usando el iframe que Zeno proporciona o verifica la URL/CORS.');
    }
  } else {
    audio.pause();
    if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-play-circle fa-2x"></i>';
  }
}

// next and prev stream (cambian de URL)
function nextStream() {
  current = (current + 1) % streams.length;
  cargarStream(current);
  audio.play().catch(()=>{ if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-play-circle fa-2x"></i>'; });
  if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-pause-circle fa-2x"></i>';
}
function prevStream() {
  current = (current - 1 + streams.length) % streams.length;
  cargarStream(current);
  audio.play().catch(()=>{ if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-play-circle fa-2x"></i>'; });
  if (btnPlay) btnPlay.innerHTML = '<i class="fa fa-pause-circle fa-2x"></i>';
}

// listeners
if (btnPlay) btnPlay.addEventListener('click', togglePlay);
if (btnNext) btnNext.addEventListener('click', nextStream);
if (btnPrev) btnPrev.addEventListener('click', prevStream);

// volumen
if (volRange && audio) {
  volRange.addEventListener('input', (e) => {
    audio.volume = parseFloat(e.target.value);
  });
}

// mute toggle
if (muteBtn && audio) {
  muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.innerHTML = audio.muted ? '<i class="fa fa-volume-mute"></i>' : '<i class="fa fa-volume-high"></i>';
  });
}

// inicializar primer stream
if (streams.length > 0) {
  cargarStream(current);
}

/* ---------- Enviar saludos (validación + localStorage) ---------- */
// seleccionar elementos
const enviarBtn = document.getElementById('enviarSaludo');
const nombreInput = document.getElementById('nombre');
const mensajeInput = document.getElementById('mensaje');
const lista = document.getElementById('saludosList');
const formMsg = document.getElementById('formMsg');
const limpiarBtn = document.getElementById('limpiarSaludos');

// función segura para escapar HTML (previene XSS)
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// renderizar saludos guardados
function cargarSaludos() {
  if (!lista) return;
  lista.innerHTML = ''; // limpiar
  const arr = JSON.parse(localStorage.getItem('saludos_radio') || '[]');
  if (!arr || arr.length === 0) {
    lista.innerHTML = '<div style="padding:12px;color:#555">No hay saludos todavía. ¡Sé el primero!</div>';
    return;
  }
  // mostrar en orden inverso (último arriba)
  arr.slice().reverse().forEach(s => {
    const el = document.createElement('div');
    el.className = 'saludo-item';
    el.innerHTML = '<strong>' + escapeHtml(s.nombre) + '</strong>' +
                   '<small style="float:right;color:#333">' + escapeHtml(s.fecha) + '</small>' +
                   '<div style="margin-top:6px;color:#333">' + escapeHtml(s.mensaje) + '</div>';
    lista.appendChild(el);
  });
}

// validar y guardar saludo
function enviarSaludoHandler(e) {
  // evita acciones por defecto (si proviene de form)
  if (e && e.preventDefault) e.preventDefault();

  formMsg.textContent = ''; // limpiar mensajes

  const nombre = (nombreInput && nombreInput.value || '').trim();
  const mensaje = (mensajeInput && mensajeInput.value || '').trim();

  // validaciones
  if (nombre.length < 3) {
    formMsg.textContent = 'El nombre debe tener al menos 3 caracteres.';
    if (nombreInput) nombreInput.focus();
    return;
  }
  if (mensaje.length < 5) {
    formMsg.textContent = 'El mensaje debe tener al menos 5 caracteres.';
    if (mensajeInput) mensajeInput.focus();
    return;
  }

  // obtener array actual y push nuevo objeto
  const arr = JSON.parse(localStorage.getItem('saludos_radio') || '[]');
  const ahora = new Date();
  const fecha = ahora.toLocaleString();
  arr.push({ nombre, mensaje, fecha });

  // guardar en localStorage
  localStorage.setItem('saludos_radio', JSON.stringify(arr));

  // limpiar inputs
  if (nombreInput) nombreInput.value = '';
  if (mensajeInput) mensajeInput.value = '';

  // recargar lista y mostrar feedback
  cargarSaludos();
  formMsg.style.color = '#0a7'; // verde temporal
  formMsg.textContent = 'Saludo enviado (guardado localmente).';
  setTimeout(() => { if (formMsg) { formMsg.textContent = ''; formMsg.style.color = ''; } }, 2500);
}

// limpiar saludos
function limpiarSaludosHandler() {
  if (!confirm('¿Deseas eliminar todos los saludos guardados localmente?')) return;
  localStorage.removeItem('saludos_radio');
  cargarSaludos();
}

// listeners para botones (asegurar que existan)
if (enviarBtn) enviarBtn.addEventListener('click', enviarSaludoHandler);
if (limpiarBtn) limpiarBtn.addEventListener('click', limpiarSaludosHandler);

// cargar inicialmente los saludos
cargarSaludos();

/* ---------- Mejoras de accesibilidad y foco ---------- */
// permitir enviar saludos con Ctrl+Enter dentro del textarea
if (mensajeInput) {
  mensajeInput.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'Enter') {
      enviarSaludoHandler(e);
    }
  });
}

/* ---------- Nota CORS (si el stream no carga) ---------- */
// Si tu stream no reproduce puede ser por CORS o por URL inválida.
// Recomendación: si Zeno te da un iframe embebible, úsalo en lugar del <audio>.


/* ---------- boton amburgueza ---------- */

 
  document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger"); // selecciona el botón
    const nav = document.querySelector(".topnav");          // selecciona el menú

    hamburger.addEventListener("click", function () {
      nav.classList.toggle("active");  // alterna la clase active
      hamburger.classList.toggle("fa-times"); // cambia el ícono a X
    });
  });




