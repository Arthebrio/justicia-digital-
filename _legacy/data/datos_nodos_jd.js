/* ════════════════════════════════════════════════════════════════════
   grafos_data_octavo.js — LEXIA_mx
   Libro Octavo · Justicia Digital
   Código Nacional de Procedimientos Civiles y Familiares

   Generado desde: just_digital.csv + relaciones.csv
   29 nodos · 248 relaciones normativas

   ESTRUCTURA DE CADA NODO:
   ─────────────────────────────────────────────────────────────────
   id             → identificador único (1–29)
   centro_label   → nombre completo del concepto jurídico
   texto_esfera   → etiqueta corta (se muestra dentro de la esfera 3D)
   radio_centro   → radio visual cuando el nodo ES EL CENTRO (0.65–0.90)
   radio_satelite → radio visual cuando el nodo ES SATÉLITE  (0.45–0.65)
   tamanio        → escala 1–10 derivada de radio_centro
                    (campo requerido por el motor three-visualizer.js)
   orbita         → capa orbital propia del nodo:
                    3 = nuclear/identidad  (conceptos esenciales)
                    2 = gobernanza/operación
                    1 = contexto/riesgo    (conceptos periféricos)
   definicion     → definición normativa basada en el texto legal
   satelites      → nodos relacionados, cada uno con:
                    { id, orbita, vinculo }
                     id     → id del nodo satélite
                     orbita → distancia orbital desde este centro
                              (1=cercano, 2=medio, 3=lejano)
                     vinculo → texto descriptivo de la relación
   ════════════════════════════════════════════════════════════════════ */

export const datasetJusticiaDigital = [
  // ── Nodo 1: Expediente electrónico ──
  {
    id:             1,
    centro_label:   'Expediente electrónico',
    texto_esfera:   'Expediente Electrónico',
    radio_centro:   0.9,
    radio_satelite: 0.65,
    tamanio:        10,
    orbita:         3,
    definicion:     `Registro digital que almacena cronológicamente las actuaciones de un juicio, siendo un reflejo fiel del expediente físico y pudiendo ser la única modalidad si las partes acuerdan`,
    satelites: [
      { id: 13, orbita: 1, vinculo: 'Expediente electrónico - Sincronización' },
      { id: 12, orbita: 1, vinculo: 'Expediente electrónico - Digitalización' },
      { id:  4, orbita: 1, vinculo: 'Expediente electrónico - Procedimientos en línea' },
      { id:  3, orbita: 1, vinculo: 'Expediente electrónico - Justicia Digital' },
      { id: 15, orbita: 2, vinculo: 'Expediente electrónico - Poderes Judiciales' },
      { id: 17, orbita: 2, vinculo: 'Expediente electrónico - Consejos de la Judicatura' },
      { id: 22, orbita: 2, vinculo: 'Expediente electrónico - Respaldo de datos' },
      { id: 11, orbita: 2, vinculo: 'Expediente electrónico - Evidencia digital' },
      { id: 20, orbita: 3, vinculo: 'Expediente electrónico - Desahogo de pruebas' },
      { id: 18, orbita: 3, vinculo: 'Expediente electrónico - Lenguaje sencillo' },
      { id: 28, orbita: 3, vinculo: 'Expediente electrónico - Confidencialidad' },
    ],
  },

  // ── Nodo 2: Firma electrónica avanzada ──
  {
    id:             2,
    centro_label:   'Firma electrónica avanzada',
    texto_esfera:   'Firma elec avanzada',
    radio_centro:   0.9,
    radio_satelite: 0.65,
    tamanio:        10,
    orbita:         3,
    definicion:     `Herramienta digital autenticada que otorga validez legal a promociones y actuaciones, poseyendo el mismo valor jurídico que la firma autógrafa para manifestar la voluntad dentro del proceso`,
    satelites: [
      { id: 25, orbita: 1, vinculo: 'Firma electrónica avanzada - Firma autógrafa' },
      { id: 29, orbita: 1, vinculo: 'Firma electrónica avanzada - Mensaje de datos' },
      { id:  6, orbita: 1, vinculo: 'Firma electrónica avanzada - Equivalencia Funcional' },
      { id: 27, orbita: 1, vinculo: 'Firma electrónica avanzada - Integridad' },
      { id:  1, orbita: 1, vinculo: 'Firma electrónica avanzada - Expediente electrónico' },
      { id: 10, orbita: 2, vinculo: 'Firma electrónica avanzada - FIREL' },
      { id: 13, orbita: 2, vinculo: 'Firma electrónica avanzada - Sincronización' },
      { id: 16, orbita: 2, vinculo: 'Firma electrónica avanzada - Persona juzgadora' },
      { id: 15, orbita: 2, vinculo: 'Firma electrónica avanzada - Poderes Judiciales' },
      { id: 28, orbita: 3, vinculo: 'Firma electrónica avanzada - Confidencialidad' },
    ],
  },

  // ── Nodo 3: Justicia Digital ──
  {
    id:             3,
    centro_label:   'Justicia Digital',
    texto_esfera:   'Justicia Digital',
    radio_centro:   0.9,
    radio_satelite: 0.65,
    tamanio:        10,
    orbita:         3,
    definicion:     `Marco normativo para tramitar procedimientos en línea e integrar expedientes electrónicos nacionalmente, garantizando un sistema equitativo, seguro y gratuito para todas las partes involucradas en los juicios`,
    satelites: [
      { id:  1, orbita: 1, vinculo: 'Justicia Digital - Expediente electrónico' },
      { id:  4, orbita: 1, vinculo: 'Justicia Digital - Procedimientos en línea' },
      { id:  7, orbita: 2, vinculo: 'Justicia Digital - Neutralidad Tecnológica' },
      { id: 15, orbita: 2, vinculo: 'Justicia Digital - Poderes Judiciales' },
      { id: 16, orbita: 2, vinculo: 'Justicia Digital - Persona juzgadora' },
      { id: 17, orbita: 2, vinculo: 'Justicia Digital - Consejos de la Judicatura' },
      { id: 20, orbita: 3, vinculo: 'Justicia Digital - Desahogo de pruebas' },
      { id: 27, orbita: 3, vinculo: 'Justicia Digital - Integridad' },
      { id: 28, orbita: 3, vinculo: 'Justicia Digital - Confidencialidad' },
    ],
  },

  // ── Nodo 4: Procedimientos en línea ──
  {
    id:             4,
    centro_label:   'Procedimientos en línea',
    texto_esfera:   'Procedimiento en línea',
    radio_centro:   0.85,
    radio_satelite: 0.61,
    tamanio:        9,
    orbita:         2,
    definicion:     `Tramitación de juicios mediante herramientas tecnológicas y sistemas digitales autorizados, permitiendo a las partes litigar a distancia con plena validez jurídica según el marco legal vigente`,
    satelites: [
      { id:  3, orbita: 1, vinculo: 'Procedimientos en línea - Justicia Digital' },
      { id:  1, orbita: 1, vinculo: 'Procedimientos en línea - Expediente electrónico' },
      { id:  9, orbita: 1, vinculo: 'Procedimientos en línea - Audiencias Virtuales' },
      { id: 12, orbita: 1, vinculo: 'Procedimientos en línea - Digitalización' },
      { id: 11, orbita: 2, vinculo: 'Procedimientos en línea - Evidencia digital' },
      { id: 16, orbita: 2, vinculo: 'Procedimientos en línea - Persona juzgadora' },
      { id: 20, orbita: 2, vinculo: 'Procedimientos en línea - Desahogo de pruebas' },
      { id: 27, orbita: 2, vinculo: 'Procedimientos en línea - Integridad' },
      { id: 18, orbita: 3, vinculo: 'Procedimientos en línea - Lenguaje sencillo' },
    ],
  },

  // ── Nodo 5: Seguridad de la Información ──
  {
    id:             5,
    centro_label:   'Seguridad de la Información',
    texto_esfera:   'Seguridad Información',
    radio_centro:   0.85,
    radio_satelite: 0.61,
    tamanio:        9,
    orbita:         2,
    definicion:     `Garantía obligatoria de confidencialidad, integridad y disponibilidad de los datos procesales, protegiéndolos mediante medidas técnicas contra cualquier acceso, pérdida, alteración o modificación no autorizada por la ley`,
    satelites: [
      { id: 27, orbita: 1, vinculo: 'Seguridad de la Información - Integridad' },
      { id: 28, orbita: 1, vinculo: 'Seguridad de la Información - Confidencialidad' },
      { id: 26, orbita: 1, vinculo: 'Seguridad de la Información - Disponibilidad' },
      { id:  8, orbita: 2, vinculo: 'Seguridad de la Información - Ciberseguridad' },
      { id: 22, orbita: 2, vinculo: 'Seguridad de la Información - Respaldo de datos' },
      { id: 23, orbita: 2, vinculo: 'Seguridad de la Información - Certificados digitales' },
      { id: 12, orbita: 2, vinculo: 'Seguridad de la Información - Digitalización' },
      { id: 11, orbita: 2, vinculo: 'Seguridad de la Información - Evidencia digital' },
      { id: 21, orbita: 2, vinculo: 'Seguridad de la Información - Identificación oficial' },
      { id: 17, orbita: 2, vinculo: 'Seguridad de la Información - Consejos de la Judicatura' },
    ],
  },

  // ── Nodo 6: Equivalencia Funcional ──
  {
    id:             6,
    centro_label:   'Equivalencia Funcional',
    texto_esfera:   'Equivalencia Funcional',
    radio_centro:   0.85,
    radio_satelite: 0.61,
    tamanio:        9,
    orbita:         2,
    definicion:     `Principio rector que prohíbe negar efectos jurídicos o validez a la información por el solo hecho de encontrarse contenida en un documento electrónico o en un mensaje digital`,
    satelites: [
      { id: 25, orbita: 1, vinculo: 'Equivalencia Funcional - Firma autógrafa' },
      { id: 29, orbita: 1, vinculo: 'Equivalencia Funcional - Mensaje de datos' },
      { id: 24, orbita: 1, vinculo: 'Equivalencia Funcional - No Discriminación' },
      { id:  2, orbita: 1, vinculo: 'Equivalencia Funcional - Firma electrónica avanzada' },
      { id: 10, orbita: 2, vinculo: 'Equivalencia Funcional - FIREL' },
      { id: 12, orbita: 2, vinculo: 'Equivalencia Funcional - Digitalización' },
      { id:  7, orbita: 2, vinculo: 'Equivalencia Funcional - Neutralidad Tecnológica' },
    ],
  },

  // ── Nodo 7: Neutralidad Tecnológica ──
  {
    id:             7,
    centro_label:   'Neutralidad Tecnológica',
    texto_esfera:   'Neutralidad Tecnológica',
    radio_centro:   0.8,
    radio_satelite: 0.57,
    tamanio:        8,
    orbita:         2,
    definicion:     `Principio que impide imponer tecnologías específicas, permitiendo el uso de diversos sistemas digitales autorizados por los Consejos de la Judicatura sin favorecer a un desarrollador o software particular`,
    satelites: [
      { id:  6, orbita: 1, vinculo: 'Neutralidad Tecnológica - Equivalencia Funcional' },
      { id: 29, orbita: 1, vinculo: 'Neutralidad Tecnológica - Mensaje de datos' },
      { id:  3, orbita: 2, vinculo: 'Neutralidad Tecnológica - Justicia Digital' },
      { id: 17, orbita: 2, vinculo: 'Neutralidad Tecnológica - Consejos de la Judicatura' },
      { id: 13, orbita: 2, vinculo: 'Neutralidad Tecnológica - Sincronización' },
      { id: 11, orbita: 2, vinculo: 'Neutralidad Tecnológica - Evidencia digital' },
      { id: 26, orbita: 2, vinculo: 'Neutralidad Tecnológica - Disponibilidad' },
      { id: 24, orbita: 2, vinculo: 'Neutralidad Tecnológica - No Discriminación' },
      { id: 19, orbita: 3, vinculo: 'Neutralidad Tecnológica - Áreas de transmisión' },
    ],
  },

  // ── Nodo 8: Ciberseguridad ──
  {
    id:             8,
    centro_label:   'Ciberseguridad',
    texto_esfera:   'Ciberseguridad',
    radio_centro:   0.8,
    radio_satelite: 0.57,
    tamanio:        8,
    orbita:         2,
    definicion:     `Conjunto de políticas y medidas técnicas implementadas por las autoridades para mitigar riesgos cibernéticos, protegiendo los sistemas de justicia digital contra ataques, intrusiones o alteraciones de datos sensibles`,
    satelites: [
      { id:  5, orbita: 2, vinculo: 'Ciberseguridad - Seguridad de la Información' },
      { id: 17, orbita: 2, vinculo: 'Ciberseguridad - Consejos de la Judicatura' },
      { id: 22, orbita: 2, vinculo: 'Ciberseguridad - Respaldo de datos' },
      { id: 14, orbita: 2, vinculo: 'Ciberseguridad - Interrupciones del sistema' },
      { id: 15, orbita: 2, vinculo: 'Ciberseguridad - Poderes Judiciales' },
      { id: 19, orbita: 3, vinculo: 'Ciberseguridad - Áreas de transmisión' },
    ],
  },

  // ── Nodo 9: Audiencias Virtuales ──
  {
    id:             9,
    centro_label:   'Audiencias Virtuales',
    texto_esfera:   'Audiencias Virtuales',
    radio_centro:   0.8,
    radio_satelite: 0.57,
    tamanio:        8,
    orbita:         2,
    definicion:     `Diligencias procesales celebradas mediante videoconferencia u otros medios de comunicación a distancia, permitiendo la participación de las partes sin necesidad de presencia física en el juzgado o local`,
    satelites: [
      { id: 21, orbita: 1, vinculo: 'Audiencias Virtuales - Identificación oficial' },
      { id: 19, orbita: 1, vinculo: 'Audiencias Virtuales - Áreas de transmisión' },
      { id:  4, orbita: 1, vinculo: 'Audiencias Virtuales - Procedimientos en línea' },
      { id: 16, orbita: 2, vinculo: 'Audiencias Virtuales - Persona juzgadora' },
      { id: 20, orbita: 2, vinculo: 'Audiencias Virtuales - Desahogo de pruebas' },
      { id: 11, orbita: 2, vinculo: 'Audiencias Virtuales - Evidencia digital' },
      { id: 15, orbita: 2, vinculo: 'Audiencias Virtuales - Poderes Judiciales' },
      { id: 18, orbita: 3, vinculo: 'Audiencias Virtuales - Lenguaje sencillo' },
      { id: 14, orbita: 3, vinculo: 'Audiencias Virtuales - Interrupciones del sistema' },
      { id:  5, orbita: 3, vinculo: 'Audiencias Virtuales - Seguridad de la Información' },
    ],
  },

  // ── Nodo 10: FIREL ──
  {
    id:             10,
    centro_label:   'FIREL',
    texto_esfera:   'FIREL',
    radio_centro:   0.75,
    radio_satelite: 0.53,
    tamanio:        7,
    orbita:         1,
    definicion:     `Firma Electrónica Certificada del Poder Judicial de la Federación, utilizada como ejemplo de firma electrónica avanzada homologada para autenticar de forma segura las promociones enviadas al sistema`,
    satelites: [
      { id:  2, orbita: 1, vinculo: 'FIREL - Firma electrónica avanzada' },
      { id: 29, orbita: 1, vinculo: 'FIREL - Mensaje de datos' },
      { id:  6, orbita: 1, vinculo: 'FIREL - Equivalencia Funcional' },
      { id: 15, orbita: 2, vinculo: 'FIREL - Poderes Judiciales' },
      { id: 21, orbita: 2, vinculo: 'FIREL - Identificación oficial' },
      { id: 24, orbita: 2, vinculo: 'FIREL - No Discriminación' },
      { id: 25, orbita: 2, vinculo: 'FIREL - Firma autógrafa' },
      { id: 28, orbita: 3, vinculo: 'FIREL - Confidencialidad' },
    ],
  },

  // ── Nodo 11: Evidencia digital ──
  {
    id:             11,
    centro_label:   'Evidencia digital',
    texto_esfera:   'Evidencia digital',
    radio_centro:   0.75,
    radio_satelite: 0.53,
    tamanio:        7,
    orbita:         1,
    definicion:     `Registro electrónico o videograbado generado durante las audiencias virtuales para certificar la identidad de los participantes y documentar legalmente el desarrollo de las actuaciones y diligencias celebradas`,
    satelites: [
      { id:  9, orbita: 1, vinculo: 'Evidencia digital - Audiencias Virtuales' },
      { id: 20, orbita: 1, vinculo: 'Evidencia digital - Desahogo de pruebas' },
      { id:  1, orbita: 1, vinculo: 'Evidencia digital - Expediente electrónico' },
      { id: 21, orbita: 2, vinculo: 'Evidencia digital - Identificación oficial' },
      { id: 12, orbita: 2, vinculo: 'Evidencia digital - Digitalización' },
      { id:  7, orbita: 2, vinculo: 'Evidencia digital - Neutralidad Tecnológica' },
      { id:  4, orbita: 2, vinculo: 'Evidencia digital - Procedimientos en línea' },
      { id: 25, orbita: 2, vinculo: 'Evidencia digital - Firma autógrafa' },
      { id:  5, orbita: 3, vinculo: 'Evidencia digital - Seguridad de la Información' },
    ],
  },

  // ── Nodo 12: Digitalización ──
  {
    id:             12,
    centro_label:   'Digitalización',
    texto_esfera:   'Digitalización',
    radio_centro:   0.75,
    radio_satelite: 0.53,
    tamanio:        7,
    orbita:         1,
    definicion:     `Acto de convertir documentos físicos en archivos electrónicos para incorporarlos al expediente digital, requiriendo la certificación de un funcionario facultado para garantizar la fidelidad del documento resultante`,
    satelites: [
      { id:  1, orbita: 1, vinculo: 'Digitalización - Expediente electrónico' },
      { id: 13, orbita: 1, vinculo: 'Digitalización - Sincronización' },
      { id: 27, orbita: 1, vinculo: 'Digitalización - Integridad' },
      { id:  6, orbita: 1, vinculo: 'Digitalización - Equivalencia Funcional' },
      { id:  4, orbita: 2, vinculo: 'Digitalización - Procedimientos en línea' },
      { id:  5, orbita: 2, vinculo: 'Digitalización - Seguridad de la Información' },
      { id: 23, orbita: 2, vinculo: 'Digitalización - Certificados digitales' },
      { id: 11, orbita: 2, vinculo: 'Digitalización - Evidencia digital' },
      { id: 16, orbita: 2, vinculo: 'Digitalización - Persona juzgadora' },
    ],
  },

  // ── Nodo 13: Sincronización ──
  {
    id:             13,
    centro_label:   'Sincronización',
    texto_esfera:   'Sincronización',
    radio_centro:   0.75,
    radio_satelite: 0.53,
    tamanio:        7,
    orbita:         1,
    definicion:     `Proceso técnico y jurídico para asegurar que el expediente electrónico sea un reflejo fiel del físico, manteniendo la misma información ordenada cronológicamente y certificada por un funcionario`,
    satelites: [
      { id:  1, orbita: 1, vinculo: 'Sincronización - Expediente electrónico' },
      { id: 12, orbita: 1, vinculo: 'Sincronización - Digitalización' },
      { id:  2, orbita: 1, vinculo: 'Sincronización - Firma electrónica avanzada' },
      { id: 16, orbita: 2, vinculo: 'Sincronización - Persona juzgadora' },
      { id: 17, orbita: 2, vinculo: 'Sincronización - Consejos de la Judicatura' },
      { id: 23, orbita: 2, vinculo: 'Sincronización - Certificados digitales' },
      { id: 25, orbita: 2, vinculo: 'Sincronización - Firma autógrafa' },
      { id:  7, orbita: 2, vinculo: 'Sincronización - Neutralidad Tecnológica' },
      { id: 14, orbita: 3, vinculo: 'Sincronización - Interrupciones del sistema' },
    ],
  },

  // ── Nodo 14: Interrupciones del sistema ──
  {
    id:             14,
    centro_label:   'Interrupciones del sistema',
    texto_esfera:   'Interrupción Sistema',
    radio_centro:   0.7,
    radio_satelite: 0.49,
    tamanio:        6,
    orbita:         1,
    definicion:     `Fallas técnicas o casos fortuitos que impiden el acceso a las plataformas judiciales, provocando la suspensión justificada de los plazos legales por el tiempo que dure la incidencia técnica`,
    satelites: [
      { id: 17, orbita: 2, vinculo: 'Interrupciones del sistema - Consejos de la Judicatura' },
      { id:  8, orbita: 2, vinculo: 'Interrupciones del sistema - Ciberseguridad' },
      { id: 15, orbita: 2, vinculo: 'Interrupciones del sistema - Poderes Judiciales' },
      { id: 16, orbita: 2, vinculo: 'Interrupciones del sistema - Persona juzgadora' },
      { id:  9, orbita: 3, vinculo: 'Interrupciones del sistema - Audiencias Virtuales' },
      { id: 19, orbita: 3, vinculo: 'Interrupciones del sistema - Áreas de transmisión' },
      { id: 13, orbita: 3, vinculo: 'Interrupciones del sistema - Sincronización' },
    ],
  },

  // ── Nodo 15: Poderes Judiciales ──
  {
    id:             15,
    centro_label:   'Poderes Judiciales',
    texto_esfera:   'Poderes Judiciales',
    radio_centro:   0.7,
    radio_satelite: 0.49,
    tamanio:        6,
    orbita:         1,
    definicion:     `Instituciones responsables de proveer la infraestructura tecnológica, mantener sistemas funcionales y accesibles, además de implementar políticas de ciberseguridad y realizar respaldos de la información de los expedientes`,
    satelites: [
      { id:  1, orbita: 1, vinculo: 'Poderes Judiciales - Expediente electrónico' },
      { id:  3, orbita: 1, vinculo: 'Poderes Judiciales - Justicia Digital' },
      { id:  8, orbita: 2, vinculo: 'Poderes Judiciales - Ciberseguridad' },
      { id: 22, orbita: 2, vinculo: 'Poderes Judiciales - Respaldo de datos' },
      { id: 17, orbita: 2, vinculo: 'Poderes Judiciales - Consejos de la Judicatura' },
      { id: 16, orbita: 2, vinculo: 'Poderes Judiciales - Persona juzgadora' },
      { id:  5, orbita: 2, vinculo: 'Poderes Judiciales - Seguridad de la Información' },
      { id: 10, orbita: 3, vinculo: 'Poderes Judiciales - FIREL' },
    ],
  },

  // ── Nodo 16: Persona juzgadora ──
  {
    id:             16,
    centro_label:   'Persona juzgadora',
    texto_esfera:   'Persona Juzgadora',
    radio_centro:   0.7,
    radio_satelite: 0.49,
    tamanio:        6,
    orbita:         1,
    definicion:     `Autoridad encargada de dirigir los procedimientos digitales, presidir audiencias virtuales, valorar pruebas y dictar sentencias, explicando sus resoluciones en lenguaje sencillo para la comprensión de las partes`,
    satelites: [
      { id:  9, orbita: 1, vinculo: 'Persona juzgadora - Audiencias Virtuales' },
      { id:  4, orbita: 1, vinculo: 'Persona juzgadora - Procedimientos en línea' },
      { id: 20, orbita: 1, vinculo: 'Persona juzgadora - Desahogo de pruebas' },
      { id: 18, orbita: 1, vinculo: 'Persona juzgadora - Lenguaje sencillo' },
      { id:  1, orbita: 2, vinculo: 'Persona juzgadora - Expediente electrónico' },
      { id:  3, orbita: 2, vinculo: 'Persona juzgadora - Justicia Digital' },
      { id: 15, orbita: 2, vinculo: 'Persona juzgadora - Poderes Judiciales' },
      { id: 17, orbita: 2, vinculo: 'Persona juzgadora - Consejos de la Judicatura' },
      { id: 12, orbita: 2, vinculo: 'Persona juzgadora - Digitalización' },
      { id: 13, orbita: 2, vinculo: 'Persona juzgadora - Sincronización' },
      { id:  2, orbita: 2, vinculo: 'Persona juzgadora - Firma electrónica avanzada' },
      { id:  5, orbita: 2, vinculo: 'Persona juzgadora - Seguridad de la Información' },
      { id: 14, orbita: 3, vinculo: 'Persona juzgadora - Interrupciones del sistema' },
    ],
  },

  // ── Nodo 17: Consejos de la Judicatura ──
  {
    id:             17,
    centro_label:   'Consejos de la Judicatura',
    texto_esfera:   'Consejo Judicatura',
    radio_centro:   0.7,
    radio_satelite: 0.49,
    tamanio:        6,
    orbita:         1,
    definicion:     `Órganos encargados de autorizar los sistemas tecnológicos y reglamentos técnicos que permiten la operación de la justicia digital, supervisando el cumplimiento de los estándares de seguridad establecidos`,
    satelites: [
      { id:  3, orbita: 1, vinculo: 'Consejos de la Judicatura - Justicia Digital' },
      { id: 15, orbita: 2, vinculo: 'Consejos de la Judicatura - Poderes Judiciales' },
      { id: 16, orbita: 2, vinculo: 'Consejos de la Judicatura - Persona juzgadora' },
      { id:  5, orbita: 2, vinculo: 'Consejos de la Judicatura - Seguridad de la Información' },
      { id:  8, orbita: 2, vinculo: 'Consejos de la Judicatura - Ciberseguridad' },
      { id:  1, orbita: 2, vinculo: 'Consejos de la Judicatura - Expediente electrónico' },
      { id: 27, orbita: 2, vinculo: 'Consejos de la Judicatura - Integridad' },
      { id: 14, orbita: 2, vinculo: 'Consejos de la Judicatura - Interrupciones del sistema' },
      { id: 13, orbita: 2, vinculo: 'Consejos de la Judicatura - Sincronización' },
    ],
  },

  // ── Nodo 18: Lenguaje sencillo ──
  {
    id:             18,
    centro_label:   'Lenguaje sencillo',
    texto_esfera:   'Lenguaje Sencillo',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Obligación de la persona juzgadora de explicar el sentido de su sentencia de forma clara y comprensible antes de su redacción formal, facilitando el entendimiento para los ciudadanos`,
    satelites: [
      { id: 16, orbita: 1, vinculo: 'Lenguaje sencillo - Persona juzgadora' },
      { id: 24, orbita: 2, vinculo: 'Lenguaje sencillo - No Discriminación' },
      { id:  9, orbita: 2, vinculo: 'Lenguaje sencillo - Audiencias Virtuales' },
      { id:  4, orbita: 2, vinculo: 'Lenguaje sencillo - Procedimientos en línea' },
      { id:  1, orbita: 3, vinculo: 'Lenguaje sencillo - Expediente electrónico' },
      { id: 29, orbita: 3, vinculo: 'Lenguaje sencillo - Mensaje de datos' },
      { id: 28, orbita: 3, vinculo: 'Lenguaje sencillo - Confidencialidad' },
    ],
  },

  // ── Nodo 19: Áreas de transmisión ──
  {
    id:             19,
    centro_label:   'Áreas de transmisión',
    texto_esfera:   'Áreas Transmisión',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Espacios físicos específicos desde donde deben declarar testigos o peritos en audiencias virtuales, diseñados para garantizar que el declarante no sea asistido ni influenciado externamente por terceros`,
    satelites: [
      { id:  9, orbita: 1, vinculo: 'Áreas de transmisión - Audiencias Virtuales' },
      { id:  4, orbita: 1, vinculo: 'Áreas de transmisión - Procedimientos en línea' },
      { id:  7, orbita: 2, vinculo: 'Áreas de transmisión - Neutralidad Tecnológica' },
      { id:  8, orbita: 2, vinculo: 'Áreas de transmisión - Ciberseguridad' },
      { id: 24, orbita: 2, vinculo: 'Áreas de transmisión - No Discriminación' },
      { id: 15, orbita: 2, vinculo: 'Áreas de transmisión - Poderes Judiciales' },
      { id: 14, orbita: 3, vinculo: 'Áreas de transmisión - Interrupciones del sistema' },
      { id: 22, orbita: 3, vinculo: 'Áreas de transmisión - Respaldo de datos' },
    ],
  },

  // ── Nodo 20: Desahogo de pruebas ──
  {
    id:             20,
    centro_label:   'Desahogo de pruebas',
    texto_esfera:   'Desahog Pruebas',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Fase procesal realizada de forma virtual donde se presentan testimonios o peritajes, requiriendo medidas de seguridad adicionales para evitar que los declarantes reciban asistencia externa durante su declaración`,
    satelites: [
      { id:  9, orbita: 1, vinculo: 'Desahogo de pruebas - Audiencias Virtuales' },
      { id:  4, orbita: 1, vinculo: 'Desahogo de pruebas - Procedimientos en línea' },
      { id: 11, orbita: 1, vinculo: 'Desahogo de pruebas - Evidencia digital' },
      { id:  1, orbita: 1, vinculo: 'Desahogo de pruebas - Expediente electrónico' },
      { id: 16, orbita: 2, vinculo: 'Desahogo de pruebas - Persona juzgadora' },
      { id: 23, orbita: 2, vinculo: 'Desahogo de pruebas - Certificados digitales' },
      { id:  3, orbita: 2, vinculo: 'Desahogo de pruebas - Justicia Digital' },
      { id: 19, orbita: 3, vinculo: 'Desahogo de pruebas - Áreas de transmisión' },
    ],
  },

  // ── Nodo 21: Identificación oficial ──
  {
    id:             21,
    centro_label:   'Identificación oficial',
    texto_esfera:   'Identificación Oficial',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Documento original que los participantes deben exhibir ante la cámara durante las audiencias virtuales para acreditar su identidad legal y permitir la generación de la evidencia digital correspondiente`,
    satelites: [
      { id:  9, orbita: 1, vinculo: 'Identificación oficial - Audiencias Virtuales' },
      { id: 11, orbita: 1, vinculo: 'Identificación oficial - Evidencia digital' },
      { id: 10, orbita: 2, vinculo: 'Identificación oficial - FIREL' },
      { id: 25, orbita: 2, vinculo: 'Identificación oficial - Firma autógrafa' },
      { id:  5, orbita: 2, vinculo: 'Identificación oficial - Seguridad de la Información' },
      { id: 28, orbita: 3, vinculo: 'Identificación oficial - Confidencialidad' },
    ],
  },

  // ── Nodo 22: Respaldo de datos ──
  {
    id:             22,
    centro_label:   'Respaldo de datos',
    texto_esfera:   'Respaldo de Datos',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Obligación técnica de los Poderes Judiciales de mantener copias de seguridad seguras de toda la información electrónica de los expedientes para garantizar su permanencia, conservación y recuperación ante fallo`,
    satelites: [
      { id:  5, orbita: 1, vinculo: 'Respaldo de datos - Seguridad de la Información' },
      { id: 26, orbita: 1, vinculo: 'Respaldo de datos - Disponibilidad' },
      { id: 27, orbita: 1, vinculo: 'Respaldo de datos - Integridad' },
      { id: 28, orbita: 1, vinculo: 'Respaldo de datos - Confidencialidad' },
      { id:  1, orbita: 2, vinculo: 'Respaldo de datos - Expediente electrónico' },
      { id: 15, orbita: 2, vinculo: 'Respaldo de datos - Poderes Judiciales' },
      { id:  8, orbita: 2, vinculo: 'Respaldo de datos - Ciberseguridad' },
      { id: 23, orbita: 2, vinculo: 'Respaldo de datos - Certificados digitales' },
      { id: 19, orbita: 3, vinculo: 'Respaldo de datos - Áreas de transmisión' },
    ],
  },

  // ── Nodo 23: Certificados digitales ──
  {
    id:             23,
    centro_label:   'Certificados digitales',
    texto_esfera:   'Certificados Digitales',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Herramientas tecnológicas que validan la identidad de los firmantes y la vigencia de sus firmas electrónicas, cuya verificación periódica es responsabilidad de la autoridad para garantizar seguridad`,
    satelites: [
      { id:  5, orbita: 1, vinculo: 'Certificados digitales - Seguridad de la Información' },
      { id: 26, orbita: 1, vinculo: 'Certificados digitales - Disponibilidad' },
      { id: 27, orbita: 1, vinculo: 'Certificados digitales - Integridad' },
      { id: 28, orbita: 1, vinculo: 'Certificados digitales - Confidencialidad' },
      { id: 12, orbita: 2, vinculo: 'Certificados digitales - Digitalización' },
      { id: 13, orbita: 2, vinculo: 'Certificados digitales - Sincronización' },
      { id: 22, orbita: 2, vinculo: 'Certificados digitales - Respaldo de datos' },
      { id: 20, orbita: 3, vinculo: 'Certificados digitales - Desahogo de pruebas' },
    ],
  },

  // ── Nodo 24: No Discriminación ──
  {
    id:             24,
    centro_label:   'No Discriminación',
    texto_esfera:   'No Discriminación',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Concepto ligado a la equivalencia funcional que garantiza el mismo trato legal y procesal para la información digital frente a la impresa, asegurando la validez de actos electrónicos`,
    satelites: [
      { id:  6, orbita: 1, vinculo: 'No Discriminación - Equivalencia Funcional' },
      { id:  7, orbita: 2, vinculo: 'No Discriminación - Neutralidad Tecnológica' },
      { id: 29, orbita: 2, vinculo: 'No Discriminación - Mensaje de datos' },
      { id: 10, orbita: 2, vinculo: 'No Discriminación - FIREL' },
      { id: 25, orbita: 2, vinculo: 'No Discriminación - Firma autógrafa' },
      { id: 18, orbita: 3, vinculo: 'No Discriminación - Lenguaje sencillo' },
      { id: 19, orbita: 3, vinculo: 'No Discriminación - Áreas de transmisión' },
    ],
  },

  // ── Nodo 25: Firma autógrafa ──
  {
    id:             25,
    centro_label:   'Firma autógrafa',
    texto_esfera:   'Firma Autógrafa',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Rúbrica manuscrita utilizada tradicionalmente en documentos físicos, la cual sirve como estándar de comparación para otorgar la misma validez legal a la firma electrónica avanzada en procedimientos digitales`,
    satelites: [
      { id:  2, orbita: 1, vinculo: 'Firma autógrafa - Firma electrónica avanzada' },
      { id:  6, orbita: 1, vinculo: 'Firma autógrafa - Equivalencia Funcional' },
      { id: 10, orbita: 2, vinculo: 'Firma autógrafa - FIREL' },
      { id: 21, orbita: 2, vinculo: 'Firma autógrafa - Identificación oficial' },
      { id: 29, orbita: 2, vinculo: 'Firma autógrafa - Mensaje de datos' },
      { id: 24, orbita: 2, vinculo: 'Firma autógrafa - No Discriminación' },
      { id: 11, orbita: 3, vinculo: 'Firma autógrafa - Evidencia digital' },
      { id: 13, orbita: 3, vinculo: 'Firma autógrafa - Sincronización' },
    ],
  },

  // ── Nodo 26: Disponibilidad ──
  {
    id:             26,
    centro_label:   'Disponibilidad',
    texto_esfera:   'Disponibilidad',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Certeza técnica de que los sistemas y la información electrónica estarán accesibles para los usuarios autorizados cuando sea necesario para el ejercicio de sus derechos procesales y legales`,
    satelites: [
      { id:  5, orbita: 1, vinculo: 'Disponibilidad - Seguridad de la Información' },
      { id: 27, orbita: 1, vinculo: 'Disponibilidad - Integridad' },
      { id: 28, orbita: 1, vinculo: 'Disponibilidad - Confidencialidad' },
      { id: 22, orbita: 2, vinculo: 'Disponibilidad - Respaldo de datos' },
      { id:  7, orbita: 2, vinculo: 'Disponibilidad - Neutralidad Tecnológica' },
      { id: 23, orbita: 2, vinculo: 'Disponibilidad - Certificados digitales' },
      { id: 14, orbita: 3, vinculo: 'Disponibilidad - Interrupciones del sistema' },
    ],
  },

  // ── Nodo 27: Integridad ──
  {
    id:             27,
    centro_label:   'Integridad',
    texto_esfera:   'Integridad',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Se considera que un documento electrónico o mensaje de datos es íntegro si ha permanecido completo e inalterado independientemente de los cambios que haya sufrido el medio que lo contiene`,
    satelites: [
      { id:  5, orbita: 1, vinculo: 'Integridad - Seguridad de la Información' },
      { id: 26, orbita: 1, vinculo: 'Integridad - Disponibilidad' },
      { id:  2, orbita: 1, vinculo: 'Integridad - Firma electrónica avanzada' },
      { id: 12, orbita: 1, vinculo: 'Integridad - Digitalización' },
      { id:  3, orbita: 2, vinculo: 'Integridad - Justicia Digital' },
      { id:  4, orbita: 2, vinculo: 'Integridad - Procedimientos en línea' },
      { id: 17, orbita: 2, vinculo: 'Integridad - Consejos de la Judicatura' },
      { id: 23, orbita: 2, vinculo: 'Integridad - Certificados digitales' },
      { id: 22, orbita: 2, vinculo: 'Integridad - Respaldo de datos' },
    ],
  },

  // ── Nodo 28: Confidencialidad ──
  {
    id:             28,
    centro_label:   'Confidencialidad',
    texto_esfera:   'Confidencialidad',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Elemento esencial de la seguridad que asegura que la información del expediente digital sea accesible únicamente para las partes autorizadas, impidiendo la divulgación de datos sensibles a terceros`,
    satelites: [
      { id:  5, orbita: 1, vinculo: 'Confidencialidad - Seguridad de la Información' },
      { id: 26, orbita: 1, vinculo: 'Confidencialidad - Disponibilidad' },
      { id:  3, orbita: 2, vinculo: 'Confidencialidad - Justicia Digital' },
      { id: 23, orbita: 2, vinculo: 'Confidencialidad - Certificados digitales' },
      { id: 10, orbita: 2, vinculo: 'Confidencialidad - FIREL' },
      { id:  2, orbita: 2, vinculo: 'Confidencialidad - Firma electrónica avanzada' },
      { id: 21, orbita: 2, vinculo: 'Confidencialidad - Identificación oficial' },
      { id: 22, orbita: 2, vinculo: 'Confidencialidad - Respaldo de datos' },
      { id: 18, orbita: 3, vinculo: 'Confidencialidad - Lenguaje sencillo' },
    ],
  },

  // ── Nodo 29: Mensaje de datos ──
  {
    id:             29,
    centro_label:   'Mensaje de datos',
    texto_esfera:   'Mensaje de Datos',
    radio_centro:   0.65,
    radio_satelite: 0.45,
    tamanio:        5,
    orbita:         1,
    definicion:     `Información generada, enviada, recibida o archivada por medios electrónicos u ópticos, la cual posee validez jurídica plena bajo el principio de equivalencia funcional establecido en la ley`,
    satelites: [
      { id:  6, orbita: 1, vinculo: 'Mensaje de datos - Equivalencia Funcional' },
      { id:  2, orbita: 1, vinculo: 'Mensaje de datos - Firma electrónica avanzada' },
      { id:  1, orbita: 1, vinculo: 'Mensaje de datos - Expediente electrónico' },
      { id:  7, orbita: 2, vinculo: 'Mensaje de datos - Neutralidad Tecnológica' },
      { id: 24, orbita: 2, vinculo: 'Mensaje de datos - No Discriminación' },
      { id: 10, orbita: 2, vinculo: 'Mensaje de datos - FIREL' },
      { id: 25, orbita: 2, vinculo: 'Mensaje de datos - Firma autógrafa' },
      { id: 18, orbita: 3, vinculo: 'Mensaje de datos - Lenguaje sencillo' },
      { id: 12, orbita: 3, vinculo: 'Mensaje de datos - Digitalización' },
    ],
  },

];

export default datasetJusticiaDigital;