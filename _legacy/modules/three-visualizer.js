/* ╔══════════════════════════════════════════════════════════════════╗
   ║          three-visualizer.js  —  LEXIA_MX                       ║
   ║          Visualizador 3D Orbital · Justicia Digital              ║
   ║          Versión 5  —  2026                                      ║
   ║                                                                  ║
   ║  ADAPTADO A datasetJusticiaDigital:                              ║
   ║  · Órbitas por número (1/2/3) en lugar de texto Alta/Media/Baja ║
   ║  · Radio de esferas desde radio_centro y radio_satelite          ║
   ║  · Texto horizontal dentro de cada esfera (Sprite transparente)  ║
   ║  · Callback por id numérico del nodo (no por label)              ║
   ╚══════════════════════════════════════════════════════════════════╝ */


/* ════════════════════════════════════════════════════════════════════
   

   BLOQUE DE CONFIGURACIÓN CENTRAL
   ─────────────────────────────────────────────────────────────────
   Modifica SOLO este bloque para ajustar el comportamiento visual.
   ════════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ── ESCENA ─────────────────────────────────────────────────── */
  FONDO_COLOR:            0x04040f,   // Negro azulado profundo
  NIEBLA_DENSIDAD:        0.016,      // 0 = sin niebla | 0.05 = muy densa
  ALTO_CANVAS:            500,        // Alto del canvas en píxeles

  /* ── ESTRELLAS ──────────────────────────────────────────────── */
  ESTRELLAS_CANTIDAD:     1600,       // Número de estrellas en el fondo
  ESTRELLAS_TAMANIO:      0.33,       // Tamaño de cada punto-estrella
  ESTRELLAS_OPACIDAD:     0.55,       // 0.0 – 1.0
  ESTRELLAS_RANGO:        220,        // Dispersión en el espacio (unidades Three.js)

  /* ── NODO CENTRAL — esfera ──────────────────────────────────── */
  CENTRO_COLOR:           '#d4890a',  // Color de la esfera central (dorado)
  CENTRO_RUGOSIDAD:       0.35,       // 0 = brillante | 1 = mate
  CENTRO_METALICO:        0.10,       // 0 = plástico | 1 = metálico

  /* ── NODO CENTRAL — texto interior ─────────────────────────── */
  CENTRO_TEXTO_COLOR:     '#000000',  // Color del texto del nodo central
  CENTRO_TEXTO_SOMBRA:    'rgba(0,0,0,0.0)',
  CENTRO_TEXTO_ESCALA:    1.25,       // Multiplicador sobre el diámetro de la esfera
  CENTRO_TEXTO_OFFSET_Z:  0.02,       // Desplazamiento hacia la cámara (anti z-fighting)

  /* ── SATÉLITES — esferas ────────────────────────────────────── */
  SATELITE_COLOR:         '#1a4a8a',  // Color de TODOS los satélites (azul)
  SATELITE_RUGOSIDAD:     0.40,
  SATELITE_METALICO:      0.05,

  /* ── SATÉLITES — texto interior ─────────────────────────────── */
  SATELITE_TEXTO_COLOR:   '#f5d63c',  // Color del texto de los satélites
  SATELITE_TEXTO_SOMBRA:  'rgba(0,0,0,0.95)',
  SATELITE_TEXTO_ESCALA:  1.45,       // Multiplicador sobre el diámetro de la esfera
  SATELITE_TEXTO_OFFSET_Z: 0.02,

  /* ── TEXTO — parámetros compartidos ────────────────────────── */
  TEXTO_FUENTE_GRANDE:    '32px',     // Para texto corto (≤ 9 chars)
  TEXTO_FUENTE_PEQUENA:   '26px',     // Para texto largo (> 9 chars)
  TEXTO_FAMILIA:          '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
  TEXTO_MAX_CHARS_LINEA:  14,         // Máximo de caracteres por línea
  TEXTO_SOMBRA_BLUR:      8,
  TEXTO_NEGRITA:          true,

  /* ── ÓRBITAS ────────────────────────────────────────────────── */
  //
  // Los satélites se distribuyen en anillos según su campo `orbita`:
  //   orbita: 1 → ORBITA_UNO  (más cercana al centro)
  //   orbita: 2 → ORBITA_DOS  (intermedia)
  //   orbita: 3 → ORBITA_TRES (más lejana)
  //
  ORBITA_UNO:             1.9,        // Radio del anillo orbital 1
  ORBITA_DOS:             3.4,        // Radio del anillo orbital 2
  ORBITA_TRES:            4.8,        // Radio del anillo orbital 3

  ORBITA_INCLINACION:     0.12,       // Inclinación del plano orbital (radianes, ~7°)

  /* ── LÍNEAS DE CONEXIÓN ─────────────────────────────────────── */
  LINEA_COLOR:            0x1a3a6a,
  LINEA_OPACIDAD:         0.30,

  /* ── CÁMARA ─────────────────────────────────────────────────── */
  CAMARA_FOV:             45,
  CAMARA_DISTANCIA_INI:   14,
  CAMARA_DIST_MIN:        5,
  CAMARA_DIST_MAX:        24,
  CAMARA_ROT_Y_INI:       0.45,
  CAMARA_ROT_Y_MIN:      -1.35,
  CAMARA_ROT_Y_MAX:       1.35,

  /* ── INTERACCIÓN ────────────────────────────────────────────── */
  MOUSE_SENSIBILIDAD:     0.008,
  SCROLL_SENSIBILIDAD:    0.014,
  AUTO_ROTACION:          true,
  AUTO_ROTACION_VEL:      0.0010,

  /* ── LUCES ──────────────────────────────────────────────────── */
  LUZ_AMBIENTAL_COLOR:    0x253055,
  LUZ_AMBIENTAL_INT:      1.4,
  LUZ_PRINCIPAL_COLOR:    0xffffff,
  LUZ_PRINCIPAL_INT:      0.7,
  LUZ_RELLENO_COLOR:      0x2244aa,
  LUZ_RELLENO_INT:        0.7,
};


/* ════════════════════════════════════════════════════════════════════
   VARIABLES DE ESTADO INTERNO
   ════════════════════════════════════════════════════════════════ */

let scene, camera, renderer;
let esferaCentro   = null;
let spriteCentro   = null;
let satelites      = [];   // Meshes de esferas satélite (para raycaster)
let spritesTexto   = [];   // Sprites de texto de satélites
let lineasConexion = [];
let currentOnSateliteClick = null;

// Control de cámara orbital
let isDragging = false;
let lastMouseX = 0, lastMouseY = 0;
let rotX       = 0;
let rotY       = CONFIG.CAMARA_ROT_Y_INI;
let distancia  = CONFIG.CAMARA_DISTANCIA_INI;
let autoRotate = CONFIG.AUTO_ROTACION;

// Cachés de texturas
const texturaEsferaCache = new Map();
const texturaTextoCache  = new Map();


/* ════════════════════════════════════════════════════════════════════
   UTILIDADES DE COLOR
   ════════════════════════════════════════════════════════════════ */

function aclarar(hex, amount) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, (n >> 16)         + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff)        + amount);
  return `rgb(${r},${g},${b})`;
}
function oscurecer(hex, amount) { return aclarar(hex, -amount); }


/* ════════════════════════════════════════════════════════════════════
   TEXTURA DE ESFERA (solo degradado de color, sin texto)
   ─────────────────────────────────────────────────────────────────
   El texto se añade como Sprite separado centrado en la esfera,
   así se mantiene horizontal y legible sin distorsión.
   ════════════════════════════════════════════════════════════════ */

function crearTexturaEsfera(colorBase) {
  if (texturaEsferaCache.has(colorBase)) return texturaEsferaCache.get(colorBase);

  const S   = 256;
  const cv  = document.createElement('canvas');
  cv.width  = cv.height = S;
  const ctx = cv.getContext('2d');

  const grad = ctx.createRadialGradient(S * 0.35, S * 0.28, S * 0.04, S / 2, S / 2, S / 2);
  grad.addColorStop(0,   aclarar(colorBase, 75));
  grad.addColorStop(0.5, colorBase);
  grad.addColorStop(1,   oscurecer(colorBase, 55));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  // Borde especular sutil
  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth   = 3;
  ctx.strokeRect(1, 1, S - 2, S - 2);

  const tex = new THREE.CanvasTexture(cv);
  texturaEsferaCache.set(colorBase, tex);
  return tex;
}

function crearEsfera(colorBase, radio, rugosidad, metalico) {
  const mat = new THREE.MeshStandardMaterial({
    map:       crearTexturaEsfera(colorBase),
    roughness: rugosidad,
    metalness: metalico,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radio, 36, 36), mat);
}


/* ════════════════════════════════════════════════════════════════════
   SPRITE DE TEXTO — TRANSPARENTE, CENTRADO DENTRO DE LA ESFERA
   ─────────────────────────────────────────────────────────────────
   THREE.Sprite siempre mira a la cámara (billboarding automático).
   El canvas tiene fondo transparente → solo se ven los píxeles
   del texto, dando el efecto de letras flotando dentro de la esfera.
   ════════════════════════════════════════════════════════════════ */

function dividirEnLineas(texto) {
  const max     = CONFIG.TEXTO_MAX_CHARS_LINEA;
  const palabras = (texto || '?').trim().split(/\s+/);
  const lineas   = [];
  let actual     = '';
  palabras.forEach(p => {
    const prueba = actual ? `${actual} ${p}` : p;
    if (prueba.length <= max) { actual = prueba; }
    else { if (actual) lineas.push(actual); actual = p.substring(0, max); }
  });
  if (actual) lineas.push(actual);
  return lineas;
}

function crearSpriteTexto(texto, colorTexto, colorSombra, radioEsfera, escalaRelativa, offsetZ) {
  const cacheKey = `${texto}__${colorTexto}`;
  let tex;

  if (texturaTextoCache.has(cacheKey)) {
    tex = texturaTextoCache.get(cacheKey);
  } else {
    const S   = 256;
    const cv  = document.createElement('canvas');
    cv.width  = cv.height = S;
    const ctx = cv.getContext('2d');

    // Fondo completamente transparente
    ctx.clearRect(0, 0, S, S);

    const esCorto  = texto.length <= 9;
    const tamFont  = esCorto ? CONFIG.TEXTO_FUENTE_GRANDE : CONFIG.TEXTO_FUENTE_PEQUENA;
    const peso     = CONFIG.TEXTO_NEGRITA ? 'Bold' : 'normal';
    ctx.font       = `${peso} ${tamFont} ${CONFIG.TEXTO_FAMILIA}`;

    const lineas    = dividirEnLineas(texto);
    const altoLinea = esCorto ? 52 : 42;
    const totalAlto = lineas.length * altoLinea;
    const startY    = (S - totalAlto) / 2 + altoLinea / 2;

    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';

    lineas.forEach((linea, i) => {
      const y = startY + i * altoLinea;
      // Sombra gruesa primero para contraste
      ctx.fillStyle = colorSombra;
      ctx.shadowColor  = colorSombra;
      ctx.shadowBlur   = CONFIG.TEXTO_SOMBRA_BLUR * 2;
      ctx.fillText(linea, S / 2, y);
      // Texto en color encima
      ctx.fillStyle  = colorTexto;
      ctx.shadowBlur = CONFIG.TEXTO_SOMBRA_BLUR * 0.5;
      ctx.fillText(linea, S / 2, y);
    });

    tex = new THREE.CanvasTexture(cv);
    texturaTextoCache.set(cacheKey, tex);
  }

  const mat = new THREE.SpriteMaterial({
    map:         tex,
    transparent: true,
    depthTest:   false,   // siempre visible sobre la esfera propia
    depthWrite:  false,
  });

  const sprite = new THREE.Sprite(mat);
  const lado   = radioEsfera * 2 * escalaRelativa;
  sprite.scale.set(lado, lado, 1);
  sprite.userData.offsetZ = offsetZ;
  return sprite;
}

// Coloca el sprite exactamente en el centro de la esfera
// con un leve desplazamiento radial hacia la cámara
function posicionarSpriteEnEsfera(sprite, pos) {
  const dir = new THREE.Vector3(pos.x, pos.y, pos.z);
  if (dir.length() < 0.001) dir.set(0, 0, 1);
  dir.normalize().multiplyScalar(sprite.userData.offsetZ || 0.02);
  sprite.position.set(pos.x + dir.x, pos.y + dir.y, pos.z + dir.z);
}


/* ════════════════════════════════════════════════════════════════════
   CAMPO DE ESTRELLAS
   ════════════════════════════════════════════════════════════════ */

function crearEstrellas() {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  for (let i = 0; i < CONFIG.ESTRELLAS_CANTIDAD; i++) {
    const r = CONFIG.ESTRELLAS_RANGO;
    pos.push(
      (Math.random() - 0.5) * r,
      (Math.random() - 0.5) * r,
      (Math.random() - 0.5) * r,
    );
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xffffff, size: CONFIG.ESTRELLAS_TAMANIO,
    transparent: true, opacity: CONFIG.ESTRELLAS_OPACIDAD,
  }));
}


/* ════════════════════════════════════════════════════════════════════
   LÍNEAS DE CONEXIÓN
   ════════════════════════════════════════════════════════════════ */

function crearLinea(desde, hasta) {
  const mat = new THREE.LineBasicMaterial({
    color: CONFIG.LINEA_COLOR, transparent: true, opacity: CONFIG.LINEA_OPACIDAD,
  });
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...desde),
      new THREE.Vector3(...hasta),
    ]),
    mat
  );
}


/* ════════════════════════════════════════════════════════════════════
   CÁMARA ORBITAL
   ─────────────────────────────────────────────────────────────────
   La cámara orbita alrededor del origen (0,0,0) usando coordenadas
   esféricas. La escena permanece quieta — esto garantiza que el
   raycaster y los sprites funcionen correctamente en todo momento.
   ════════════════════════════════════════════════════════════════ */

function actualizarCamara() {
  const cosY = Math.cos(rotY);
  camera.position.set(
    Math.sin(rotX) * cosY * distancia,
    Math.sin(rotY)        * distancia,
    Math.cos(rotX) * cosY * distancia,
  );
  camera.lookAt(0, 0, 0);
}


/* ════════════════════════════════════════════════════════════════════
   POSICIONAMIENTO EN ÓRBITA CIRCULAR
   ─────────────────────────────────────────────────────────────────
   Distribuye `total` nodos uniformemente en un anillo circular
   al radio `radioOrbita`, con leve inclinación sobre el eje X.
   ════════════════════════════════════════════════════════════════ */

function posicionEnOrbita(indice, total, radioOrbita) {
  const angulo = total > 1 ? (indice / total) * Math.PI * 2 : 0;
  const inc    = CONFIG.ORBITA_INCLINACION;
  return {
    x: Math.cos(angulo) * radioOrbita,
    y: Math.sin(angulo) * radioOrbita * Math.sin(inc),
    z: Math.sin(angulo) * radioOrbita * Math.cos(inc),
  };
}

/* Convierte el número de órbita (1/2/3) al radio físico configurado */
function obtenerRadioOrbita(orbita) {
  const mapa = { 1: CONFIG.ORBITA_UNO, 2: CONFIG.ORBITA_DOS, 3: CONFIG.ORBITA_TRES };
  return mapa[orbita] ?? CONFIG.ORBITA_UNO;
}


/* ════════════════════════════════════════════════════════════════════
   INICIALIZACIÓN DEL VISUALIZADOR
   ─────────────────────────────────────────────────────────────────
   Parámetros:
     containerId        — id del div contenedor (para resize responsivo)
     canvasId           — id del elemento <canvas>
     onSateliteClick    — callback(id) llamado al hacer click en un satélite
                          recibe el id NUMÉRICO del nodo (no el label)
   ════════════════════════════════════════════════════════════════ */

export function initThreeVisualizer(containerId, canvasId, onSateliteClick) {
  console.log('🟢 Iniciando visualizador 3D LEXIA_MX · Justicia Digital...');

  const container = document.getElementById(containerId);
  const canvas    = document.getElementById(canvasId);
  if (!container || !canvas) { console.error('❌ Contenedor o canvas no encontrado'); return false; }

  currentOnSateliteClick = onSateliteClick;

  const ancho = container.offsetWidth || 800;
  const alto  = CONFIG.ALTO_CANVAS;

  canvas.width        = ancho;
  canvas.height       = alto;
  canvas.style.width  = '100%';
  canvas.style.height = `${alto}px`;

  /* ── Escena ── */
  scene            = new THREE.Scene();
  scene.background = new THREE.Color(CONFIG.FONDO_COLOR);
  scene.fog        = new THREE.FogExp2(CONFIG.FONDO_COLOR, CONFIG.NIEBLA_DENSIDAD);

  /* ── Cámara ── */
  camera    = new THREE.PerspectiveCamera(CONFIG.CAMARA_FOV, ancho / alto, 0.1, 1000);
  rotX = 0; rotY = CONFIG.CAMARA_ROT_Y_INI; distancia = CONFIG.CAMARA_DISTANCIA_INI;
  actualizarCamara();

  /* ── Renderer ── */
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(ancho, alto);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  /* ── Luces ── */
  scene.add(new THREE.AmbientLight(CONFIG.LUZ_AMBIENTAL_COLOR, CONFIG.LUZ_AMBIENTAL_INT));
  const luzP = new THREE.DirectionalLight(CONFIG.LUZ_PRINCIPAL_COLOR, CONFIG.LUZ_PRINCIPAL_INT);
  luzP.position.set(6, 10, 4); scene.add(luzP);
  const luzR = new THREE.PointLight(CONFIG.LUZ_RELLENO_COLOR, CONFIG.LUZ_RELLENO_INT, 40);
  luzR.position.set(-8, -4, -8); scene.add(luzR);

  /* ── Estrellas ── */
  scene.add(crearEstrellas());

  /* ── Eventos de interacción ── */
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging = true; autoRotate = false;
    lastMouseX = e.clientX; lastMouseY = e.clientY;
    canvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    rotX += (e.clientX - lastMouseX) * CONFIG.MOUSE_SENSIBILIDAD;
    rotY += (e.clientY - lastMouseY) * CONFIG.MOUSE_SENSIBILIDAD;
    rotY  = Math.max(CONFIG.CAMARA_ROT_Y_MIN, Math.min(CONFIG.CAMARA_ROT_Y_MAX, rotY));
    actualizarCamara();
    lastMouseX = e.clientX; lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; canvas.style.cursor = 'grab'; });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    distancia += e.deltaY * CONFIG.SCROLL_SENSIBILIDAD;
    distancia  = Math.max(CONFIG.CAMARA_DIST_MIN, Math.min(CONFIG.CAMARA_DIST_MAX, distancia));
    actualizarCamara();
  }, { passive: false });

  canvas.style.cursor = 'grab';

  /* ── Raycaster: detectar clicks sobre esferas satélite ── */
  const raycaster = new THREE.Raycaster();
  const mouse     = new THREE.Vector2();

  canvas.addEventListener('click', (e) => {
    if (!currentOnSateliteClick || satelites.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    mouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1;
    mouse.y = -((e.clientY - rect.top)  / rect.height)  * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(satelites);
    if (hits.length > 0) {
      const nodoId = hits[0].object.userData.nodoId;
      if (nodoId !== undefined) currentOnSateliteClick(nodoId);
    }
  });

  /* ── Loop de animación ── */
  function animate() {
    requestAnimationFrame(animate);
    if (autoRotate && !isDragging) { rotX += CONFIG.AUTO_ROTACION_VEL; actualizarCamara(); }
    renderer.render(scene, camera);
  }
  animate();

  /* ── Resize responsivo ── */
  window.addEventListener('resize', () => {
    const w = container.offsetWidth || 800;
    camera.aspect = w / alto; camera.updateProjectionMatrix();
    renderer.setSize(w, alto);
  });

  console.log('✅ Visualizador listo — 3 órbitas numéricas | texto dentro de esferas');
  return true;
}


/* ════════════════════════════════════════════════════════════════════
   ACTUALIZACIÓN DEL GRAFO 3D
   ─────────────────────────────────────────────────────────────────
   Parámetros:
     nodoCentro          — objeto nodo completo de datasetJusticiaDigital
                           usa: texto_esfera, radio_centro
     satelitesEnriquecidos — array ya resuelto por obtenerSatelitesEnriquecidos,
                           cada elemento: { id, texto_esfera, radio_satelite, orbita }
   ════════════════════════════════════════════════════════════════ */

export function actualizarVisualizador3D(nodoCentro, satelitesEnriquecidos) {
  if (!scene) { console.error('❌ Scene no inicializada'); return; }
  console.log(`🎨 "${nodoCentro.centro_label}" | ${satelitesEnriquecidos.length} satélites`);

  autoRotate = CONFIG.AUTO_ROTACION;

  /* ── Limpiar escena anterior ── */
  satelites.forEach(s      => scene.remove(s));
  spritesTexto.forEach(sp  => scene.remove(sp));
  lineasConexion.forEach(l => scene.remove(l));
  satelites = []; spritesTexto = []; lineasConexion = [];
  if (esferaCentro) scene.remove(esferaCentro);
  if (spriteCentro) scene.remove(spriteCentro);

  /* ── Nodo central — usa radio_centro del nodo ── */
  const radioCentro = nodoCentro.radio_centro ?? 0.9;

  esferaCentro = crearEsfera(
    CONFIG.CENTRO_COLOR, radioCentro,
    CONFIG.CENTRO_RUGOSIDAD, CONFIG.CENTRO_METALICO,
  );
  scene.add(esferaCentro);

  spriteCentro = crearSpriteTexto(
    nodoCentro.texto_esfera || nodoCentro.centro_label || '?',
    CONFIG.CENTRO_TEXTO_COLOR,
    CONFIG.CENTRO_TEXTO_SOMBRA,
    radioCentro,
    CONFIG.CENTRO_TEXTO_ESCALA,
    CONFIG.CENTRO_TEXTO_OFFSET_Z,
  );
  posicionarSpriteEnEsfera(spriteCentro, { x: 0, y: 0, z: 0 });
  scene.add(spriteCentro);

  if (!satelitesEnriquecidos || satelitesEnriquecidos.length === 0) {
    console.warn('⚠️ Sin satélites para mostrar'); return;
  }

  /* ── Agrupar satélites por su número de órbita (1, 2, 3) ── */
  const porOrbita = { 1: [], 2: [], 3: [] };
  satelitesEnriquecidos.forEach(sat => {
    const o = Number(sat.orbita) || 1;
    if (porOrbita[o]) porOrbita[o].push(sat);
    else porOrbita[1].push(sat);   // fallback a órbita 1
  });

  /* ── Construir esferas satélite + textos + líneas ── */
  Object.entries(porOrbita).forEach(([orbitaId, lista]) => {
    if (!lista.length) return;
    const radioOrbita = obtenerRadioOrbita(Number(orbitaId));

    lista.forEach((satData, indice) => {
      // radio_satelite viene directamente del nodo resuelto
      const radioEsfera = satData.radio_satelite ?? 0.55;
      const pos         = posicionEnOrbita(indice, lista.length, radioOrbita);

      /* — Esfera — */
      const sat = crearEsfera(
        CONFIG.SATELITE_COLOR, radioEsfera,
        CONFIG.SATELITE_RUGOSIDAD, CONFIG.SATELITE_METALICO,
      );
      sat.position.set(pos.x, pos.y, pos.z);
      // userData guarda el id numérico para el callback de navegación
      sat.userData = { nodoId: satData.id, texto: satData.texto_esfera };
      scene.add(sat);
      satelites.push(sat);

      /* — Sprite de texto centrado dentro de la esfera — */
      const sp = crearSpriteTexto(
        satData.texto_esfera || satData.centro_label || '?',
        CONFIG.SATELITE_TEXTO_COLOR,
        CONFIG.SATELITE_TEXTO_SOMBRA,
        radioEsfera,
        CONFIG.SATELITE_TEXTO_ESCALA,
        CONFIG.SATELITE_TEXTO_OFFSET_Z,
      );
      posicionarSpriteEnEsfera(sp, pos);
      scene.add(sp);
      spritesTexto.push(sp);

      /* — Línea de conexión — */
      scene.add(crearLinea([0, 0, 0], [pos.x, pos.y, pos.z]));
      lineasConexion.push(crearLinea([0, 0, 0], [pos.x, pos.y, pos.z]));
    });
  });

  console.log(`✅ ${satelites.length} satélites listos`);
}


/* ════════════════════════════════════════════════════════════════════
   LIMPIEZA COMPLETA
   ════════════════════════════════════════════════════════════════ */

export function limpiarVisualizador() {
  satelites.forEach(s      => scene?.remove(s));
  spritesTexto.forEach(sp  => scene?.remove(sp));
  lineasConexion.forEach(l => scene?.remove(l));
  satelites = []; spritesTexto = []; lineasConexion = [];
  if (esferaCentro) { scene?.remove(esferaCentro); esferaCentro = null; }
  if (spriteCentro) { scene?.remove(spriteCentro); spriteCentro = null; }
  console.log('🧹 Visualizador limpiado');
}