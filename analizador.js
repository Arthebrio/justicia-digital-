/* ═══════════════════════════════════════════════════════════════════
   analizador.js — LEXIA_mx · Justicia Digital
   Controlador de navegación semántica entre nodos
   ═══════════════════════════════════════════════════════════════════ */

import { datasetJusticiaDigital } from './data/datos_nodos_jd.js';
import { obtenerSatelitesEnriquecidos, addLog } from './utils.js';

/* ── Estado de navegación ── */
let nodoCentroActual    = null;
let historialNavegacion = [];

/* ════════════════════════════════════════════════════════════════════
   INICIALIZACIÓN
   Arranca en el nodo id=3 (Justicia Digital) por ser el núcleo
   conceptual del Libro Octavo.
   ════════════════════════════════════════════════════════════════ */
export function initAnalizador() {
    addLog('Iniciando controlador de navegación semántica · Justicia Digital');

    const btnAtras = document.getElementById('btnAtras');
    if (btnAtras) btnAtras.onclick = retornarNodoAnterior;

    // Nodo de arranque: Justicia Digital (id: 3)
    const nodoInicial = datasetJusticiaDigital.find(n => n.id === 3)
                     ?? datasetJusticiaDigital[0];

    if (nodoInicial) irANodo(nodoInicial, false);
}

/* ════════════════════════════════════════════════════════════════════
   NAVEGACIÓN PRINCIPAL
   Cambia el nodo central, actualiza la UI y dispara el motor 3D.
   guardarEnHistorial = false al navegar hacia atrás o en el arranque.
   ════════════════════════════════════════════════════════════════ */
export function irANodo(nuevoNodo, guardarEnHistorial = true) {
    if (!nuevoNodo) return;

    if (guardarEnHistorial && nodoCentroActual) {
        historialNavegacion.push(nodoCentroActual);
    }

    nodoCentroActual = nuevoNodo;
    addLog(`Nodo activo: "${nodoCentroActual.centro_label}" (id: ${nodoCentroActual.id})`);

    actualizarPanelInfo();
    dispararVisualizador();
}

/* ════════════════════════════════════════════════════════════════════
   ACTUALIZACIÓN DEL PANEL DE INFORMACIÓN (HTML)
   ════════════════════════════════════════════════════════════════ */
function actualizarPanelInfo() {
    const n = nodoCentroActual;

    const el = id => document.getElementById(id);

    // Nombre del concepto central
    if (el('txtConceptoCentro')) el('txtConceptoCentro').textContent = n.centro_label;

    // Metadata: órbita propia y radio como centro
    if (el('txtOrbitaTamanio')) {
        const totalSats = n.satelites?.length ?? 0;
        el('txtOrbitaTamanio').textContent =
            `Órbita propia: ${n.orbita} · Radio centro: ${n.radio_centro} · ${totalSats} conceptos relacionados`;
    }

    // Definición normativa
    if (el('txtDefinicionTexto')) {
        el('txtDefinicionTexto').textContent = n.definicion || 'Sin definición registrada.';
    }

    // Botón atrás: visible solo si hay historial
    const btnAtras = document.getElementById('btnAtras');
    if (btnAtras) {
        btnAtras.style.display = historialNavegacion.length > 0 ? 'inline-flex' : 'none';
    }
}

/* ════════════════════════════════════════════════════════════════════
   DISPARO AL MOTOR GRÁFICO
   Resuelve los satélites y llama a window.renderizarGrafo3D
   que es expuesto por main.js para desacoplar módulos.
   ════════════════════════════════════════════════════════════════ */
function dispararVisualizador() {
    const satelites = obtenerSatelitesEnriquecidos(nodoCentroActual, datasetJusticiaDigital);
    if (window.renderizarGrafo3D) {
        window.renderizarGrafo3D(nodoCentroActual, satelites);
    }
}

/* ════════════════════════════════════════════════════════════════════
   RETROCESO EN EL HISTORIAL
   ════════════════════════════════════════════════════════════════ */
function retornarNodoAnterior() {
    if (historialNavegacion.length === 0) return;
    const nodoPrevio = historialNavegacion.pop();
    irANodo(nodoPrevio, false);
}
