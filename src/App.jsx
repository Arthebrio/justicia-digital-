import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  CircleDot,
  Network,
  Orbit,
} from 'lucide-react'
import { datasetJusticiaDigital } from './data/datosNodosJd.js'
import { obtenerSatelitesEnriquecidos } from './utils/grafoUtils.js'

const nodoInicial =
  datasetJusticiaDigital.find((nodo) => nodo.id === 3) ??
  datasetJusticiaDigital[0]

const totalRelaciones = datasetJusticiaDigital.reduce(
  (total, nodo) => total + (nodo.satelites?.length ?? 0),
  0,
)

export default function App() {
  const [nodoActivoId, setNodoActivoId] = useState(nodoInicial?.id)
  const [historial, setHistorial] = useState([])

  const nodoActivo =
    datasetJusticiaDigital.find((nodo) => nodo.id === nodoActivoId) ??
    nodoInicial
  const satelites = obtenerSatelitesEnriquecidos(
    nodoActivo,
    datasetJusticiaDigital,
  )

  function navegarA(nodo) {
    if (nodo.id === nodoActivoId) return
    setHistorial((actual) => [...actual, nodoActivoId])
    setNodoActivoId(nodo.id)
  }

  function volver() {
    const anterior = historial.at(-1)
    if (anterior === undefined) return
    setNodoActivoId(anterior)
    setHistorial(historial.slice(0, -1))
  }

  return (
    <div className="app-shell">
      <header className="site-header">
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
          href="https://despacho-ia-1.onrender.com"
          target="_blank"
          rel="noreferrer"
        >
          Página inicial <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <main className="page-content">
        <section className="intro">
          <div className="eyebrow">
            <span className="status-dot" />
            MAPA SEMÁNTICO
          </div>
          <h1>Conceptos conectados.</h1>
          <p>
            Explora las relaciones normativas de Justicia Digital en el Libro
            Octavo del Código Nacional de Procedimientos Civiles y Familiares.
          </p>
        </section>

        <section className="workspace" aria-label="Explorador de conceptos">
          <aside className="concept-sidebar">
            <div className="sidebar-heading">
              <div>
                <h2>Conceptos</h2>
                <p>{datasetJusticiaDigital.length} nodos en el mapa</p>
              </div>
              <span className="count-badge">{datasetJusticiaDigital.length}</span>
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
            <div className="detail-topline">
              <span className="section-label">
                <Orbit size={14} aria-hidden="true" />
                CONCEPTO SELECCIONADO
              </span>
              <button
                className="back-button"
                onClick={volver}
                disabled={historial.length === 0}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Volver
              </button>
            </div>

            <div className="concept-heading">
              <span className="node-number">
                NODO {String(nodoActivo.id).padStart(2, '0')}
              </span>
              <h2>{nodoActivo.centro_label}</h2>
              <p className="node-meta">
                Órbita {nodoActivo.orbita} <span>·</span> Radio centro{' '}
                {nodoActivo.radio_centro} <span>·</span> {satelites.length}{' '}
                conceptos relacionados
              </p>
            </div>

            <section className="definition-card">
              <h3>
                <BookOpen size={15} aria-hidden="true" />
                Definición normativa
              </h3>
              <p>{nodoActivo.definicion || 'Sin definición registrada.'}</p>
            </section>

            <section className="relations-section">
              <div className="relations-heading">
                <div>
                  <h3>Relaciones del concepto</h3>
                  <p>Selecciona un nodo para explorar sus conexiones.</p>
                </div>
                <span>{satelites.length}</span>
              </div>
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
                          <span>{satelite.vinculo}</span>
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
            </section>
          </article>
        </section>

        <div className="map-summary" aria-label="Resumen del mapa">
          <span>
            <Network size={15} aria-hidden="true" />
            {datasetJusticiaDigital.length} conceptos
          </span>
          <span className="summary-separator" />
          <span>
            <Orbit size={15} aria-hidden="true" />
            {totalRelaciones} relaciones normativas
          </span>
        </div>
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
