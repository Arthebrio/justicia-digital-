import React, { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Network,
  Orbit,
} from 'lucide-react'
import VisorOrbital3D from './components/VisorOrbital3D.jsx'
import { datasetJusticiaDigital } from './data/datosNodosJd.js'
import { obtenerSatelitesEnriquecidos } from './utils/grafoUtils.js'

const nodoInicial =
  datasetJusticiaDigital.find((nodo) => nodo.id === 3) ??
  datasetJusticiaDigital[0]
const mediaEscritorio = '(min-width: 900px)'

function obtenerExtracto(definicion) {
  const texto = definicion?.trim() || 'Definición no disponible.'
  return texto.length > 120 ? `${texto.slice(0, 117).trimEnd()}…` : texto
}

export default function App() {
  const [nodoActivoId, setNodoActivoId] = useState(nodoInicial?.id)
  const [historial, setHistorial] = useState([])
  const [escritorio, setEscritorio] = useState(() =>
    window.matchMedia(mediaEscritorio).matches,
  )
  const [indiceAbierto, setIndiceAbierto] = useState(() =>
    window.matchMedia(mediaEscritorio).matches,
  )
  const [relacionesAbiertas, setRelacionesAbiertas] = useState(() =>
    window.matchMedia(mediaEscritorio).matches,
  )

  useEffect(() => {
    const consulta = window.matchMedia(mediaEscritorio)
    const actualizarDisposicion = (evento) => {
      setEscritorio(evento.matches)
      setIndiceAbierto(evento.matches)
      setRelacionesAbiertas(evento.matches)
    }

    consulta.addEventListener('change', actualizarDisposicion)
    return () => consulta.removeEventListener('change', actualizarDisposicion)
  }, [])

  const nodoActivo =
    datasetJusticiaDigital.find((nodo) => nodo.id === nodoActivoId) ??
    nodoInicial
  const satelites = obtenerSatelitesEnriquecidos(
    nodoActivo,
    datasetJusticiaDigital,
  )

  function navegarA(nodo) {
    if (!nodo) return
    if (!escritorio) setIndiceAbierto(false)
    if (nodo.id === nodoActivoId) return
    setHistorial((actual) => [...actual, nodoActivoId])
    setNodoActivoId(nodo.id)
    setRelacionesAbiertas(escritorio)
  }

  function volver() {
    const anterior = historial.at(-1)
    if (anterior === undefined) return
    setNodoActivoId(anterior)
    setHistorial((prev) => prev.slice(0, -1))
    setRelacionesAbiertas(escritorio)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="/" aria-label="LEXIA_mx, inicio">
            <span className="brand-mark" aria-hidden="true">
              <Network size={20} strokeWidth={1.8} />
            </span>
            <span className="brand-name">LEXIA_mx</span>
            <span className="brand-divider" />
            <span className="brand-context">
              Justicia Digital
              <span>Libro Octavo · CNPCF</span>
            </span>
          </a>
          <a
            className="home-link"
            href="https://juristech-mx.onrender.com"
            target="_blank"
            rel="noreferrer"
          >
            Página inicial <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="page-content">
        <section
          className={`workspace${indiceAbierto ? ' index-open' : ' index-closed'}`}
          aria-label="Explorador de conceptos"
        >
          <aside
            className="concept-sidebar"
            id="concept-index"
            aria-label="Índice de conceptos"
          >
            <div className="sidebar-heading">
              <div>
                <h2>Conceptos</h2>
                <p>{datasetJusticiaDigital.length} nodos en el mapa</p>
              </div>
              <span className="count-badge">
                {datasetJusticiaDigital.length}
              </span>
            </div>
            <nav className="concept-list" aria-label="Lista de conceptos">
              {datasetJusticiaDigital.map((nodo) => (
                <button
                  className={`concept-item${nodo.id === nodoActivoId ? ' is-active' : ''}`}
                  key={nodo.id}
                  onClick={() => navegarA(nodo)}
                  aria-current={nodo.id === nodoActivoId ? 'page' : undefined}
                >
                  <CircleDot size={15} aria-hidden="true" />
                  <span>{nodo.centro_label}</span>
                  {nodo.id === nodoActivoId && (
                    <ChevronRight size={15} aria-hidden="true" />
                  )}
                </button>
              ))}
            </nav>
          </aside>

          <article className="detail-panel" aria-live="polite">
            <header className="detail-header">
              <div className="concept-heading">
                <span className="node-number">
                  NODO {String(nodoActivo.id).padStart(2, '0')}
                </span>
                <h1>{nodoActivo.centro_label}</h1>
                <p className="node-meta">
                  Órbita {nodoActivo.orbita} <span>·</span> Radio centro{' '}
                  {nodoActivo.radio_centro} <span>·</span> {satelites.length}{' '}
                  conceptos relacionados
                </p>
              </div>
              {historial.length > 0 && (
                <button className="back-button" onClick={volver}>
                  <ArrowLeft size={15} aria-hidden="true" />
                  Volver
                </button>
              )}
            </header>

            <div className="learning-layout">
              <section className="visualizer-section">
                <div className="visualizer-heading">
                  <h2>
                    <Orbit size={15} aria-hidden="true" />
                    Mapa orbital 3D
                  </h2>
                  <div className="visualizer-tools">
                    <button
                      className="index-toggle"
                      type="button"
                      aria-controls="concept-index"
                      aria-expanded={indiceAbierto}
                      onClick={() => setIndiceAbierto((abierto) => !abierto)}
                    >
                      <Network size={15} aria-hidden="true" />
                      <span className="index-toggle-desktop">
                        {indiceAbierto ? 'Ocultar índice' : 'Mostrar índice'}
                      </span>
                      <span className="index-toggle-mobile">
                        {indiceAbierto ? 'Cerrar índice' : 'Explorar índice'} (
                        {datasetJusticiaDigital.length})
                      </span>
                    </button>
                    <p>Arrastra para rotar · Rueda para acercar o alejar</p>
                  </div>
                </div>
                <VisorOrbital3D
                  nodoCentro={nodoActivo}
                  satelitesEnriquecidos={satelites}
                  onSateliteClick={(id) => {
                    const nodo = datasetJusticiaDigital.find(
                      (item) => item.id === id,
                    )
                    navegarA(nodo)
                  }}
                />
              </section>

              <section className="definition-card">
                <h2>
                  <BookOpen size={15} aria-hidden="true" />
                  Definición normativa
                </h2>
                <p>{nodoActivo.definicion || 'Sin definición registrada.'}</p>
              </section>
            </div>

            <details
              className="relations-section"
              open={relacionesAbiertas}
              onToggle={(evento) =>
                setRelacionesAbiertas(evento.currentTarget.open)
              }
            >
              <summary className="relations-heading">
                <span className="relations-heading-copy">
                  <strong>Relaciones del concepto</strong>
                  <span>Conceptos vinculados y sus definiciones.</span>
                </span>
                <span className="relations-controls">
                  <span className="relations-count">{satelites.length}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </summary>
              {satelites.length > 0 ? (
                <ul className="relation-list">
                  {satelites.map((satelite) => (
                    <li key={`${nodoActivo.id}-${satelite.id}`}>
                      <button
                        className="relation-item"
                        onClick={() =>
                          navegarA(
                            datasetJusticiaDigital.find(
                              (nodo) => nodo.id === satelite.id,
                            ),
                          )
                        }
                      >
                        <span className="relation-node" aria-hidden="true">
                          <CircleDot size={16} />
                        </span>
                        <span className="relation-copy">
                          <strong>{satelite.centro_label}</strong>
                          <span className="relation-orbit">
                            Órbita {satelite.orbita}
                          </span>
                          <span className="relation-definition">
                            {obtenerExtracto(satelite.definicion)}
                          </span>
                        </span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-state">
                  Este concepto no tiene relaciones registradas.
                </p>
              )}
            </details>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <span>LEXIA_mx</span>
        <span>
          Navegación semántica · Código Nacional de Procedimientos Civiles y
          Familiares
        </span>
      </footer>
    </div>
  )
}
