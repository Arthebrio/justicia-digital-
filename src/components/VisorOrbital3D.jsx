import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const CONFIG = {
  FONDO_COLOR: 0x04040f,
  NIEBLA_DENSIDAD: 0.016,
  ESTRELLAS_CANTIDAD: 1600,
  ESTRELLAS_TAMANIO: 0.33,
  ESTRELLAS_OPACIDAD: 0.55,
  ESTRELLAS_RANGO: 220,
  CENTRO_COLOR: '#d4890a',
  CENTRO_RUGOSIDAD: 0.35,
  CENTRO_METALICO: 0.10,
  CENTRO_TEXTO_COLOR: '#000000',
  CENTRO_TEXTO_SOMBRA: 'rgba(0,0,0,0.0)',
  CENTRO_TEXTO_ESCALA: 1.25,
  CENTRO_TEXTO_OFFSET_Z: 0.02,
  SATELITE_COLOR: '#2362b5',
  SATELITE_RUGOSIDAD: 0.40,
  SATELITE_METALICO: 0.05,
  SATELITE_TEXTO_COLOR: '#f5d63c',
  SATELITE_TEXTO_SOMBRA: 'rgba(0,0,0,0.95)',
  SATELITE_TEXTO_ESCALA: 1.45,
  SATELITE_TEXTO_OFFSET_Z: 0.02,
  TEXTO_FUENTE_GRANDE: '64px',
  TEXTO_FUENTE_PEQUENA: '52px',
  TEXTO_FAMILIA: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
  TEXTO_MAX_CHARS_LINEA: 14,
  TEXTO_SOMBRA_BLUR: 14,
  TEXTO_NEGRITA: true,
  ORBITA_UNO: 1.9,
  ORBITA_DOS: 3.4,
  ORBITA_TRES: 4.8,
  ORBITA_INCLINACION: 0.12,
  LINEA_COLOR: 0x2b5599,
  LINEA_OPACIDAD: 0.45,
  CAMARA_FOV: 45,
  CAMARA_DISTANCIA_INI: 11.5,
  CAMARA_DIST_MIN: 5,
  CAMARA_DIST_MAX: 24,
  CAMARA_ROT_Y_INI: 0.45,
  CAMARA_ROT_Y_MIN: -1.35,
  CAMARA_ROT_Y_MAX: 1.35,
  MOUSE_SENSIBILIDAD: 0.008,
  SCROLL_SENSIBILIDAD: 0.014,
  AUTO_ROTACION: true,
  AUTO_ROTACION_VEL: 0.0010,
  LUZ_AMBIENTAL_COLOR: 0x3b4d80,
  LUZ_AMBIENTAL_INT: 2.6,
  LUZ_PRINCIPAL_COLOR: 0xffffff,
  LUZ_PRINCIPAL_INT: 1.8,
  LUZ_RELLENO_COLOR: 0x2244aa,
  LUZ_RELLENO_INT: 1.4,
}

function aclarar(hex, amount) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, (n >> 16) + amount)
  const g = Math.min(255, ((n >> 8) & 0xff) + amount)
  const b = Math.min(255, (n & 0xff) + amount)
  return `rgb(${r},${g},${b})`
}

function oscurecer(hex, amount) {
  return aclarar(hex, -amount)
}

function crearTexturaEsfera(colorBase, cache) {
  if (cache.has(colorBase)) return cache.get(colorBase)

  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(
    size * 0.35,
    size * 0.28,
    size * 0.04,
    size / 2,
    size / 2,
    size / 2,
  )

  gradient.addColorStop(0, aclarar(colorBase, 105))
  gradient.addColorStop(0.5, colorBase)
  gradient.addColorStop(1, oscurecer(colorBase, 55))
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)
  context.strokeStyle = 'rgba(255,255,255,0.10)'
  context.lineWidth = 3
  context.strokeRect(1, 1, size - 2, size - 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  cache.set(colorBase, texture)
  return texture
}

function crearEsfera(colorBase, radio, rugosidad, metalico, cache) {
  const material = new THREE.MeshStandardMaterial({
    map: crearTexturaEsfera(colorBase, cache),
    roughness: rugosidad,
    metalness: metalico,
  })
  return new THREE.Mesh(new THREE.SphereGeometry(radio, 36, 36), material)
}

function dividirEnLineas(texto) {
  const max = CONFIG.TEXTO_MAX_CHARS_LINEA
  const palabras = (texto || '?').trim().split(/\s+/)
  const lineas = []
  let actual = ''

  palabras.forEach((palabra) => {
    const prueba = actual ? `${actual} ${palabra}` : palabra
    if (prueba.length <= max) {
      actual = prueba
    } else {
      if (actual) lineas.push(actual)
      actual = palabra.substring(0, max)
    }
  })
  if (actual) lineas.push(actual)
  return lineas
}

function crearSpriteTexto(
  texto,
  colorTexto,
  colorSombra,
  radioEsfera,
  escalaRelativa,
  offsetZ,
  cache,
) {
  const cacheKey = `${texto}__${colorTexto}`
  let texture = cache.get(cacheKey)

  if (!texture) {
    const size = 512
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const context = canvas.getContext('2d')
    context.clearRect(0, 0, size, size)

    const esCorto = texto.length <= 9
    const tamFont = esCorto
      ? CONFIG.TEXTO_FUENTE_GRANDE
      : CONFIG.TEXTO_FUENTE_PEQUENA
    const peso = CONFIG.TEXTO_NEGRITA ? 'Bold' : 'normal'
    context.font = `${peso} ${tamFont} ${CONFIG.TEXTO_FAMILIA}`

    const lineas = dividirEnLineas(texto)
    const altoLinea = esCorto ? 104 : 84
    const totalAlto = lineas.length * altoLinea
    const startY = (size - totalAlto) / 2 + altoLinea / 2
    context.textAlign = 'center'
    context.textBaseline = 'middle'

    lineas.forEach((linea, index) => {
      const y = startY + index * altoLinea
      context.fillStyle = colorSombra
      context.shadowColor = colorSombra
      context.shadowBlur = CONFIG.TEXTO_SOMBRA_BLUR * 2
      context.fillText(linea, size / 2, y)
      context.fillStyle = colorTexto
      context.shadowBlur = CONFIG.TEXTO_SOMBRA_BLUR * 0.5
      context.fillText(linea, size / 2, y)
    })

    texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    cache.set(cacheKey, texture)
  }

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
  const sprite = new THREE.Sprite(material)
  const side = radioEsfera * 2 * escalaRelativa
  sprite.scale.set(side, side, 1)
  sprite.userData.offsetZ = offsetZ
  return sprite
}

function posicionarSpriteEnEsfera(sprite, position) {
  const direction = new THREE.Vector3(position.x, position.y, position.z)
  if (direction.length() < 0.001) direction.set(0, 0, 1)
  direction.normalize().multiplyScalar(sprite.userData.offsetZ || 0.02)
  sprite.position.set(
    position.x + direction.x,
    position.y + direction.y,
    position.z + direction.z,
  )
}

function crearEstrellas() {
  const geometry = new THREE.BufferGeometry()
  const positions = []
  for (let index = 0; index < CONFIG.ESTRELLAS_CANTIDAD; index += 1) {
    const range = CONFIG.ESTRELLAS_RANGO
    positions.push(
      (Math.random() - 0.5) * range,
      (Math.random() - 0.5) * range,
      (Math.random() - 0.5) * range,
    )
  }
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3),
  )
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: CONFIG.ESTRELLAS_TAMANIO,
      transparent: true,
      opacity: CONFIG.ESTRELLAS_OPACIDAD,
    }),
  )
}

function crearLinea(desde, hasta) {
  const material = new THREE.LineBasicMaterial({
    color: CONFIG.LINEA_COLOR,
    transparent: true,
    opacity: CONFIG.LINEA_OPACIDAD,
  })
  const geometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(...desde),
    new THREE.Vector3(...hasta),
  ])
  return new THREE.Line(geometry, material)
}

function posicionEnOrbita(indice, total, radioOrbita) {
  const angulo = total > 1 ? (indice / total) * Math.PI * 2 : 0
  const inclinacion = CONFIG.ORBITA_INCLINACION
  return {
    x: Math.cos(angulo) * radioOrbita,
    y: Math.sin(angulo) * radioOrbita * Math.sin(inclinacion),
    z: Math.sin(angulo) * radioOrbita * Math.cos(inclinacion),
  }
}

function obtenerRadioOrbita(orbita) {
  const radios = {
    1: CONFIG.ORBITA_UNO,
    2: CONFIG.ORBITA_DOS,
    3: CONFIG.ORBITA_TRES,
  }
  return radios[orbita] ?? CONFIG.ORBITA_UNO
}

function actualizarCamara(runtime) {
  const { camera, rotX, rotY, distancia } = runtime
  const cosY = Math.cos(rotY)
  camera.position.set(
    Math.sin(rotX) * cosY * distancia,
    Math.sin(rotY) * distancia,
    Math.cos(rotX) * cosY * distancia,
  )
  camera.lookAt(0, 0, 0)
}

function liberarObjeto(object) {
  object.geometry?.dispose()
  if (Array.isArray(object.material)) {
    object.material.forEach((material) => material.dispose())
  } else {
    object.material?.dispose()
  }
}

function retirarObjeto(runtime, object) {
  if (!object) return
  runtime.scene.remove(object)
  liberarObjeto(object)
}

function limpiarGrafo(runtime) {
  runtime.satelites.forEach((sat) => retirarObjeto(runtime, sat))
  runtime.spritesTexto.forEach((sprite) => retirarObjeto(runtime, sprite))
  runtime.lineasConexion.forEach((line) => retirarObjeto(runtime, line))
  runtime.satelites = []
  runtime.spritesTexto = []
  runtime.lineasConexion = []
  retirarObjeto(runtime, runtime.esferaCentro)
  retirarObjeto(runtime, runtime.spriteCentro)
  runtime.esferaCentro = null
  runtime.spriteCentro = null
}

function renderizarGrafo(runtime, nodoCentro, satelitesEnriquecidos) {
  limpiarGrafo(runtime)
  if (!nodoCentro) return

  runtime.autoRotate = CONFIG.AUTO_ROTACION
  const radioCentro = nodoCentro.radio_centro ?? 0.9
  runtime.esferaCentro = crearEsfera(
    CONFIG.CENTRO_COLOR,
    radioCentro,
    CONFIG.CENTRO_RUGOSIDAD,
    CONFIG.CENTRO_METALICO,
    runtime.texturaEsferaCache,
  )
  runtime.scene.add(runtime.esferaCentro)

  runtime.spriteCentro = crearSpriteTexto(
    nodoCentro.texto_esfera || nodoCentro.centro_label || '?',
    CONFIG.CENTRO_TEXTO_COLOR,
    CONFIG.CENTRO_TEXTO_SOMBRA,
    radioCentro,
    CONFIG.CENTRO_TEXTO_ESCALA,
    CONFIG.CENTRO_TEXTO_OFFSET_Z,
    runtime.texturaTextoCache,
  )
  posicionarSpriteEnEsfera(runtime.spriteCentro, { x: 0, y: 0, z: 0 })
  runtime.scene.add(runtime.spriteCentro)

  const porOrbita = { 1: [], 2: [], 3: [] }
  ;(satelitesEnriquecidos ?? []).forEach((sat) => {
    const orbita = Number(sat.orbita) || 1
    if (porOrbita[orbita]) porOrbita[orbita].push(sat)
    else porOrbita[1].push(sat)
  })

  Object.entries(porOrbita).forEach(([orbitaId, lista]) => {
    if (lista.length === 0) return
    const radioOrbita = obtenerRadioOrbita(Number(orbitaId))

    lista.forEach((satData, indice) => {
      const radioEsfera = satData.radio_satelite ?? 0.55
      const position = posicionEnOrbita(indice, lista.length, radioOrbita)
      const sat = crearEsfera(
        CONFIG.SATELITE_COLOR,
        radioEsfera,
        CONFIG.SATELITE_RUGOSIDAD,
        CONFIG.SATELITE_METALICO,
        runtime.texturaEsferaCache,
      )
      sat.position.set(position.x, position.y, position.z)
      sat.userData = { nodoId: satData.id, texto: satData.texto_esfera }
      runtime.scene.add(sat)
      runtime.satelites.push(sat)

      const sprite = crearSpriteTexto(
        satData.texto_esfera || satData.centro_label || '?',
        CONFIG.SATELITE_TEXTO_COLOR,
        CONFIG.SATELITE_TEXTO_SOMBRA,
        radioEsfera,
        CONFIG.SATELITE_TEXTO_ESCALA,
        CONFIG.SATELITE_TEXTO_OFFSET_Z,
        runtime.texturaTextoCache,
      )
      posicionarSpriteEnEsfera(sprite, position)
      runtime.scene.add(sprite)
      runtime.spritesTexto.push(sprite)

      const line = crearLinea([0, 0, 0], [position.x, position.y, position.z])
      runtime.scene.add(line)
      runtime.lineasConexion.push(line)
    })
  })
}

export default function VisorOrbital3D({
  nodoCentro,
  satelitesEnriquecidos = [],
  onSateliteClick,
}) {
  const contenedorRef = useRef(null)
  const canvasRef = useRef(null)
  const runtimeRef = useRef(null)
  const onSateliteClickRef = useRef(onSateliteClick)
  onSateliteClickRef.current = onSateliteClick

  useEffect(() => {
    const container = contenedorRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return undefined

    const width = container.clientWidth || 800
    let height = width < 640 ? width : 520
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(CONFIG.FONDO_COLOR)
    scene.fog = new THREE.FogExp2(CONFIG.FONDO_COLOR, CONFIG.NIEBLA_DENSIDAD)

    const camera = new THREE.PerspectiveCamera(
      CONFIG.CAMARA_FOV,
      width / height,
      0.1,
      1000,
    )
    const runtime = {
      scene,
      camera,
      renderer: null,
      satelites: [],
      spritesTexto: [],
      lineasConexion: [],
      esferaCentro: null,
      spriteCentro: null,
      texturaEsferaCache: new Map(),
      texturaTextoCache: new Map(),
      isDragging: false,
      lastMouseX: 0,
      lastMouseY: 0,
      rotX: 0,
      rotY: CONFIG.CAMARA_ROT_Y_INI,
      distancia: CONFIG.CAMARA_DISTANCIA_INI,
      autoRotate: CONFIG.AUTO_ROTACION,
      animationFrameId: null,
    }
    actualizarCamara(runtime)

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    runtime.renderer = renderer
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    canvas.style.width = '100%'
    canvas.style.height = `${height}px`
    canvas.style.cursor = 'grab'

    scene.add(
      new THREE.AmbientLight(
        CONFIG.LUZ_AMBIENTAL_COLOR,
        CONFIG.LUZ_AMBIENTAL_INT,
      ),
    )
    const luzPrincipal = new THREE.DirectionalLight(
      CONFIG.LUZ_PRINCIPAL_COLOR,
      CONFIG.LUZ_PRINCIPAL_INT,
    )
    luzPrincipal.position.set(6, 10, 4)
    scene.add(luzPrincipal)
    const luzRelleno = new THREE.PointLight(
      CONFIG.LUZ_RELLENO_COLOR,
      CONFIG.LUZ_RELLENO_INT,
      40,
    )
    luzRelleno.position.set(-8, -4, -8)
    scene.add(luzRelleno)
    scene.add(crearEstrellas())

    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    function handleMouseDown(event) {
      if (event.button !== 0) return
      runtime.isDragging = true
      runtime.autoRotate = false
      runtime.lastMouseX = event.clientX
      runtime.lastMouseY = event.clientY
      canvas.style.cursor = 'grabbing'
    }

    function handleMouseMove(event) {
      if (!runtime.isDragging) return
      runtime.rotX +=
        (event.clientX - runtime.lastMouseX) * CONFIG.MOUSE_SENSIBILIDAD
      runtime.rotY +=
        (event.clientY - runtime.lastMouseY) * CONFIG.MOUSE_SENSIBILIDAD
      runtime.rotY = Math.max(
        CONFIG.CAMARA_ROT_Y_MIN,
        Math.min(CONFIG.CAMARA_ROT_Y_MAX, runtime.rotY),
      )
      actualizarCamara(runtime)
      runtime.lastMouseX = event.clientX
      runtime.lastMouseY = event.clientY
    }

    function handleMouseUp() {
      runtime.isDragging = false
      canvas.style.cursor = 'grab'
    }

    function handleTouchStart(event) {
      const touch = event.touches[0]
      if (!touch) return
      runtime.isDragging = true
      runtime.autoRotate = false
      runtime.lastMouseX = touch.clientX
      runtime.lastMouseY = touch.clientY
      canvas.style.cursor = 'grabbing'
    }

    function handleTouchMove(event) {
      const touch = event.touches[0]
      if (!runtime.isDragging || !touch) return
      event.preventDefault()
      runtime.rotX +=
        (touch.clientX - runtime.lastMouseX) * CONFIG.MOUSE_SENSIBILIDAD
      runtime.rotY +=
        (touch.clientY - runtime.lastMouseY) * CONFIG.MOUSE_SENSIBILIDAD
      runtime.rotY = Math.max(
        CONFIG.CAMARA_ROT_Y_MIN,
        Math.min(CONFIG.CAMARA_ROT_Y_MAX, runtime.rotY),
      )
      actualizarCamara(runtime)
      runtime.lastMouseX = touch.clientX
      runtime.lastMouseY = touch.clientY
    }

    function handleTouchEnd() {
      runtime.isDragging = false
      canvas.style.cursor = 'grab'
    }

    function handleWheel(event) {
      event.preventDefault()
      runtime.distancia += event.deltaY * CONFIG.SCROLL_SENSIBILIDAD
      runtime.distancia = Math.max(
        CONFIG.CAMARA_DIST_MIN,
        Math.min(CONFIG.CAMARA_DIST_MAX, runtime.distancia),
      )
      actualizarCamara(runtime)
    }

    function handleClick(event) {
      if (
        !onSateliteClickRef.current ||
        runtime.satelites.length === 0
      ) {
        return
      }
      const rect = canvas.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObjects(runtime.satelites)
      if (hits.length > 0) {
        const nodoId = hits[0].object.userData.nodoId
        if (nodoId !== undefined) onSateliteClickRef.current(nodoId)
      }
    }

    function handleResize() {
      const nextWidth = container.clientWidth || 800
      height = nextWidth < 640 ? nextWidth : 520
      camera.aspect = nextWidth / height
      camera.updateProjectionMatrix()
      renderer.setSize(nextWidth, height)
      canvas.style.width = '100%'
      canvas.style.height = `${height}px`
    }

    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('touchstart', handleTouchStart)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('touchend', handleTouchEnd)
    canvas.addEventListener('touchcancel', handleTouchEnd)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    canvas.addEventListener('wheel', handleWheel, { passive: false })
    canvas.addEventListener('click', handleClick)
    window.addEventListener('resize', handleResize)
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    function animate() {
      runtime.animationFrameId = window.requestAnimationFrame(animate)
      if (runtime.autoRotate && !runtime.isDragging) {
        runtime.rotX += CONFIG.AUTO_ROTACION_VEL
        actualizarCamara(runtime)
      }
      renderer.render(scene, camera)
    }
    animate()
    runtimeRef.current = runtime

    return () => {
      window.cancelAnimationFrame(runtime.animationFrameId)
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handleTouchEnd)
      canvas.removeEventListener('touchcancel', handleTouchEnd)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      canvas.removeEventListener('wheel', handleWheel)
      canvas.removeEventListener('click', handleClick)
      window.removeEventListener('resize', handleResize)
      resizeObserver.disconnect()

      limpiarGrafo(runtime)
      scene.traverse((object) => liberarObjeto(object))
      runtime.texturaEsferaCache.forEach((texture) => texture.dispose())
      runtime.texturaTextoCache.forEach((texture) => texture.dispose())
      runtime.texturaEsferaCache.clear()
      runtime.texturaTextoCache.clear()
      renderer.dispose()
      if (runtimeRef.current === runtime) runtimeRef.current = null
    }
  }, [])

  useEffect(() => {
    const runtime = runtimeRef.current
    if (runtime && nodoCentro) {
      renderizarGrafo(runtime, nodoCentro, satelitesEnriquecidos)
    }
  }, [nodoCentro, satelitesEnriquecidos])

  return (
    <div
      ref={contenedorRef}
      className="orbital-viewer"
      role="img"
      aria-label="Visualizador orbital 3D de conceptos relacionados"
    >
      <canvas ref={canvasRef} className="orbital-viewer__canvas" />
    </div>
  )
}
