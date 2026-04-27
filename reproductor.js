
  const audio = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const anteriorBtn = document.getElementById("anteriorBtn");
  const siguienteBtn = document.getElementById("siguienteBtn");
  const transmitirBtn = document.getElementById("transmitirBtn");
  const localBtn = document.getElementById("localBtn");
  const titulo = document.getElementById("tituloCancion");
  const progreso = document.getElementById("progreso");
  const volumen = document.getElementById("volumen");
  const tiempoActual = document.getElementById("tiempoActual");
  const duracionTotal = document.getElementById("duracionTotal");

  // Lista de canciones locales (agrega las que necesites)
  const canciones = [
    { nombre: "COR. SERRANO - Arrepentida", ruta: "musica/COR. SERRANO - Arrepentida.mp3" },
    { nombre: "COR. SERRANO - Cerveza mas cervaza", ruta: "musica/COR. SERRANO - Cerveza mas cervaza.mp3" },

    // Puedes agregar hasta 100 canciones aquí
  ];

  let indice = 0;
  let modoLocal = false;

  function cargarCancion(i) {
    audio.src = canciones[i].ruta;
    titulo.textContent = canciones[i].nombre;
  }

  function reproducir() {
    audio.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline';
  }

  function pausar() {
    audio.pause();
    playBtn.style.display = 'inline';
    pauseBtn.style.display = 'none';
  }

  function siguiente() {
    if (modoLocal) {
      indice = (indice + 1) % canciones.length;
      cargarCancion(indice);
      reproducir();
    }
  }

  function anterior() {
    if (modoLocal) {
      indice = (indice - 1 + canciones.length) % canciones.length;
      cargarCancion(indice);
      reproducir();
    }
  }

  function formatoTiempo(seg) {
    let minutos = Math.floor(seg / 60);
    let segundos = Math.floor(seg % 60).toString().padStart(2, '0');
    return `${minutos}:${segundos}`;
  }

  audio.ontimeupdate = () => {
    if (audio.duration) {
      progreso.value = (audio.currentTime / audio.duration) * 100;
      tiempoActual.textContent = formatoTiempo(audio.currentTime);
      duracionTotal.textContent = formatoTiempo(audio.duration);
    }
  };

  progreso.oninput = () => {
    if (audio.duration) {
      audio.currentTime = (progreso.value / 100) * audio.duration;
    }
  };

  volumen.oninput = () => {
    audio.volume = volumen.value;
  };

  playBtn.onclick = reproducir;
  pauseBtn.onclick = pausar;
  siguienteBtn.onclick = siguiente;
  anteriorBtn.onclick = anterior;

  transmitirBtn.onclick = () => {
    modoLocal = false;
    audio.src = "https://stream.zeno.fm/3kvrtz7fmj0tv"; // tu enlace
    titulo.textContent = "🔴 Radio Frecuencia Popular Transmitiendo en vivo";
    reproducir();
  };

  localBtn.onclick = () => {
    modoLocal = true;
    indice = Math.floor(Math.random() * canciones.length); // inicia aleatorio
    cargarCancion(indice);
    reproducir();
  };

  // Reproducir siguiente canción automáticamente
  audio.addEventListener("ended", () => {
    if (modoLocal) {
      siguiente();
    }
  });

  // Cargar primera por defecto (opcional)
  cargarCancion(indice);
