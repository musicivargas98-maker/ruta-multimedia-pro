// Contenido didáctico modular — Nivel 1: Producción Multimedia Comercial
// Estructura lista para poblar por module.id (ej. 'UNAD-213019', 'EXTRA-03', etc.)
//
// Formato esperado por módulo:
// {
//   resumen: string,
//   subtemas: [{ titulo, duracion, explicacion, porQueImporta, ejemploReal: { titulo, descripcion }, puntosClave: string[], recursos: [{ titulo, tipo, url }] }],
//   quiz: [{ pregunta, opciones: string[4], correcta: 0..3, explicacionCorrecta, explicacionesOpciones: string[4] }],
//   microReto: { titulo, tiempoEstimado, objetivo, entregable, pasos: string[], criteriosCalidad: string[] }
// }

export const NIVEL_1_CONTENT = {}
