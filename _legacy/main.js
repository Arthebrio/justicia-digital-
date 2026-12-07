/* ═══════════════════════════════════════════════════════════════════
   main.js — LEXIA_mx · Justicia Digital
   Punto de entrada: inicializa el motor 3D y el analizador
   ═══════════════════════════════════════════════════════════════════ */

import { initThreeVisualizer, actualizarVisualizador3D } from './modules/three-visualizer.js';
import { initAnalizador, irANodo }                       from './analizador.js';
import { datasetJusticiaDigital }                        from './data/datos_nodos_jd.js';
import { addLog }                                        from './utils.js';

function arrancarAplicacion() {
    addLog('🚀 Arrancando LEXIA_mx · Justicia Digital');

    // Exponer renderizador en window para que analizador.js lo llame
    // sin importar el módulo Three directamente (desacoplamiento)
    window.renderizarGrafo3D = (nodoCentro, satelites) => {
        actualizarVisualizador3D(nodoCentro, satelites);
    };

    // Inicializar Three.js
    // Al hacer click en un satélite recibimos su id numérico,
    // buscamos el nodo completo y navegamos a él
    const listo3D = initThreeVisualizer(
        'contenedorCanvas',   // id del div contenedor (para resize)
        'canvas3d',           // id del <canvas>
        (idSatelite) => {
            const nodoDestino = datasetJusticiaDigital.find(n => n.id === idSatelite);
            if (nodoDestino) irANodo(nodoDestino, true);
            else addLog(`⚠️ Nodo id=${idSatelite} no encontrado en el catálogo`, 'warn');
        }
    );

    if (listo3D) {
        addLog('✅ Motor 3D listo');
        initAnalizador();
    } else {
        addLog('❌ Error al inicializar el motor 3D', 'error');
    }
}

document.addEventListener('DOMContentLoaded', arrancarAplicacion);
