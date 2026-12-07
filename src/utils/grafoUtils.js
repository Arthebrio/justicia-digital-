/* ═══════════════════════════════════════════════════════════════════
   utils.js — LEXIA_mx · Justicia Digital
   Motor relacional: resuelve satélites y logs globales
   ═══════════════════════════════════════════════════════════════════ */

/**
 * Dado un nodo central y el catálogo completo, devuelve el array
 * de satélites enriquecidos con todos los campos del nodo referenciado.
 *
 * Cada satélite del array resultado contiene:
 *   id, centro_label, texto_esfera, radio_satelite, orbita, definicion, vinculo
 *
 * `orbita` en el satélite devuelto es la distancia orbital desde ESTE
 * centro (la que viene en el array satelites[] del nodo central),
 * no la órbita propia del nodo referenciado.
 */
export function obtenerSatelitesEnriquecidos(nodoCentral, catalogo) {
    if (!nodoCentral?.satelites?.length) return [];

    return nodoCentral.satelites.map(satRef => {
        const nodoReal = catalogo.find(n => n.id === satRef.id);

        if (!nodoReal) {
            // Fallback si el id no existe en el catálogo
            return {
                id:             satRef.id,
                centro_label:   `Nodo ${satRef.id}`,
                texto_esfera:   `ID: ${satRef.id}`,
                radio_satelite: 0.45,
                orbita:         satRef.orbita ?? 1,
                definicion:     'Definición no disponible.',
                vinculo:        satRef.vinculo ?? '',
            };
        }

        return {
            id:             nodoReal.id,
            centro_label:   nodoReal.centro_label,
            texto_esfera:   nodoReal.texto_esfera,
            radio_satelite: nodoReal.radio_satelite,  // radio real del nodo como satélite
            orbita:         satRef.orbita,             // distancia orbital desde este centro
            definicion:     nodoReal.definicion,
            vinculo:        satRef.vinculo ?? '',
        };
    });
}

/** Log centralizado con prefijo LEXIA_mx */
export function addLog(mensaje, tipo = 'info') {
    const txt = `[LEXIA_mx][${tipo.toUpperCase()}] ${mensaje}`;
    if      (tipo === 'error') console.error(txt);
    else if (tipo === 'warn')  console.warn(txt);
    else                       console.log(txt);
}
