// Utilidades cliente para evaluación multimodal con Gemini:
// 1. Compresión automática de imágenes en HTML5 Canvas (<= 1280px, JPEG 0.75)
// 2. Generador de prompt de respaldo para copiar y abrir en gemini.google.com

export const MAX_EVAL_IMAGES = 2
export const MAX_IMAGE_SIDE = 1280
export const JPEG_QUALITY = 0.75

/**
 * Comprime un archivo de imagen (PNG/JPG/WEBP) usando HTML5 Canvas para asegurar
 * que el payload JSON nunca supere el límite de Vercel Serverless Functions.
 */
export function compressImageFile(file, maxSide = MAX_IMAGE_SIDE, quality = JPEG_QUALITY) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Selecciona un archivo de imagen válido (PNG, JPG o WEBP).'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('No se pudo procesar la imagen. Prueba con PNG o JPG.'))
      img.onload = () => {
        const origW = img.naturalWidth || img.width
        const origH = img.naturalHeight || img.height
        const scale = Math.min(1, maxSide / Math.max(origW, origH))
        const targetW = Math.max(1, Math.round(origW * scale))
        const targetH = Math.max(1, Math.round(origH * scale))

        const canvas = document.createElement('canvas')
        canvas.width = targetW
        canvas.height = targetH
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Tu navegador no soporta compresión Canvas 2D.'))
          return
        }

        // Fondo oscuro suave para PNGs con transparencia antes de exportar a JPEG
        ctx.fillStyle = '#09090b'
        ctx.fillRect(0, 0, targetW, targetH)
        ctx.drawImage(img, 0, 0, targetW, targetH)

        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '')
        const sizeKB = Math.max(1, Math.round((base64.length * 3) / 4 / 1024))

        resolve({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          mimeType: 'image/jpeg',
          data: base64,
          previewUrl: dataUrl,
          width: targetW,
          height: targetH,
          sizeKB,
        })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

/**
 * Construye un prompt completo y estructurado para copiar al portapapeles
 * como respaldo offline o cuando aún no se configura GEMINI_API_KEY en Vercel.
 */
export function buildFallbackGeminiPrompt({
  modulo,
  nivel,
  miniProyecto,
  linkedCompetencias = [],
  submissionUrl = '',
  submissionText = '',
  imageCount = 0,
}) {
  const rubrica = (miniProyecto?.rubrica || [])
    .map((c, i) => `${i + 1}. ${c}`)
    .join('\n')

  const raps = linkedCompetencias
    .flatMap((c) => c.raps.map((r) => `- ${r.id} (${r.estado_oficial}): ${r.descripcion}`))
    .join('\n')

  return [
    'Actúa como un Mentor Senior en Ingeniería Multimedia y Diseño de Producto Digital (enfoque empleabilidad remota, combinando práctica SENA + ingeniería UNAD).',
    'Evalúa mi entrega práctica de forma honesta, concreta y accionable en español.',
    '',
    `MÓDULO: ${modulo.nombre} (${modulo.origen} ${modulo.codigo}) — ${nivel.nombre}`,
    `MINI-PROYECTO: ${miniProyecto?.titulo || 'Entrega práctica'}`,
    miniProyecto?.escenario ? `ESCENARIO: ${miniProyecto.escenario}` : '',
    miniProyecto?.retoBase ? `RETO BASE (UNAD): ${miniProyecto.retoBase}` : '',
    miniProyecto?.plusIndustria ? `PLUS DE INDUSTRIA: ${miniProyecto.plusIndustria}` : '',
    miniProyecto?.aporteAlPortafolio
      ? `APORTE AL PROYECTO INTEGRADOR: ${miniProyecto.aporteAlPortafolio}`
      : '',
    miniProyecto?.entregable ? `ENTREGABLE ESPERADO: ${miniProyecto.entregable}` : '',
    '',
    'RÚBRICA DE EVALUACIÓN (califica cada criterio como CUMPLE, PARCIAL o FALTA con comentario específico):',
    rubrica,
    '',
    raps ? `RAPS SENA VINCULADOS:\n${raps}\n` : '',
    '--- MI ENTREGA ---',
    `URL del proyecto: ${submissionUrl?.trim() || '(no adjuntada)'}`,
    imageCount > 0
      ? `Nota: tengo ${imageCount} captura(s) visual(es) de este proyecto (las adjuntaré aquí mismo en el chat).`
      : '',
    '',
    'Explicación / Código / Brief:',
    submissionText?.trim() || '(describe aquí tu entrega o adjunta tus capturas)',
    '',
    'FORMATO DE RESPUESTA SOLICITADO:',
    '1. Puntaje global (0 a 100) y veredicto ("Necesita base" <60 | "Reforzando" 60-79 | "Dominado" >=80).',
    '2. Desglose por cada uno de los 3 criterios de la rúbrica.',
    '3. Lo que hice bien (viñetas concretas).',
    '4. Máximo 3 acciones priorizadas para mejorar en mi siguiente iteración.',
    '5. Siguiente paso profesional para llevar esto a mi portafolio.',
    '6. Si mi puntaje es >= 80/100, redacta un borrador de Caso de Estudio (Título, Problema, Solución, Herramientas usadas y Aprendizaje clave) listo para publicar en GitHub/LinkedIn/Behance.',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
}

export function verdictToModuleEstado(verdict, score = 0) {
  if (verdict === 'Dominado' || score >= 80) return 'dominado'
  if (verdict === 'Reforzando' || score >= 60) return 'reforzando'
  return 'pendiente'
}

export function verdictToRapLevel(verdict, score = 0) {
  if (verdict === 'Dominado' || score >= 80) return 'dominado'
  if (verdict === 'Reforzando' || score >= 60) return 'intermedio'
  return 'por_reforzar'
}

/**
 * Crea una miniatura ligera (<= 480px, JPEG 0.6) para guardar capturas dentro de un
 * Caso de Estudio en localStorage sin arriesgar la cuota del navegador.
 */
export function createPortfolioThumbnail(dataUrl, maxSide = 480, quality = 0.6) {
  return new Promise((resolve) => {
    if (!dataUrl) {
      resolve(null)
      return
    }
    const img = new Image()
    img.onerror = () => resolve(null)
    img.onload = () => {
      const origW = img.naturalWidth || img.width
      const origH = img.naturalHeight || img.height
      const scale = Math.min(1, maxSide / Math.max(origW, origH))
      const w = Math.max(1, Math.round(origW * scale))
      const h = Math.max(1, Math.round(origH * scale))
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve(null)
        return
      }
      ctx.fillStyle = '#09090b'
      ctx.fillRect(0, 0, w, h)
      ctx.drawImage(img, 0, 0, w, h)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.src = dataUrl
  })
}

/**
 * Genera un Caso de Estudio limpio en Markdown listo para pegar en GitHub, LinkedIn o Behance.
 */
export function buildCaseStudyMarkdown(caseStudy) {
  const tools = Array.isArray(caseStudy.toolsUsed) && caseStudy.toolsUsed.length > 0
    ? caseStudy.toolsUsed.map((t) => `\`${t}\``).join(' · ')
    : '`Ingeniería Multimedia`'

  return [
    `# ${caseStudy.title || caseStudy.moduleName}`,
    '',
    `> **Nivel ${caseStudy.nivelId}** · Módulo \`${caseStudy.moduleCode || caseStudy.moduleId}\` (${caseStudy.moduleName}) · Evaluación práctica: **${caseStudy.score}/100**`,
    '',
    caseStudy.url ? `**Enlace del proyecto:** ${caseStudy.url}\n` : '',
    '## 1. Problema y contexto',
    caseStudy.problem || 'Describe aquí el problema real abordado.',
    '',
    '## 2. Solución implementada',
    caseStudy.solution || 'Describe aquí tu solución y decisiones técnicas.',
    '',
    '## 3. Herramientas y tecnologías',
    tools,
    '',
    '## 4. Aprendizaje clave e impacto',
    caseStudy.keyTakeaway || 'Síntesis del valor generado para proyectos reales.',
    caseStudy.aporteAlPortafolio ? `\n**Hilo al Proyecto Integrador:** ${caseStudy.aporteAlPortafolio}` : '',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
}
