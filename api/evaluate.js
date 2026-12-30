// Vercel Serverless Function — Multimodal Gemini Evaluator for Ruta Multimedia
// Uses native Node fetch (zero extra dependencies) and reads GEMINI_API_KEY from env only.

const VERDICTS = new Set(['Necesita base', 'Reforzando', 'Dominado'])
const RUBRIC_STATUSES = new Set(['cumple', 'parcial', 'falta'])
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const MAX_IMAGES = 2
const MAX_TOTAL_IMAGE_B64_CHARS = 3_800_000 // ~2.8 MB raw images (safely below Vercel 4.5 MB limit)

function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body)
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body))
    } catch {
      return Promise.resolve(null)
    }
  }
  return new Promise((resolve) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 5_000_000) resolve(null)
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        resolve(null)
      }
    })
    req.on('error', () => resolve(null))
  })
}

function buildSystemInstruction() {
  return [
    'Eres un Mentor Senior en Ingeniería Multimedia y Diseño de Producto Digital con experiencia liderando equipos remotos (UX/UI, desarrollo web, producción audiovisual, 3D y gestión).',
    'Tu trabajo es evaluar la entrega práctica (mini-proyecto) de un estudiante que combina base técnica del SENA con Ingeniería Multimedia de la UNAD.',
    'Evalúa con rigor honesto, empático y accionable en español claro:',
    '- Califica de 0 a 100 según evidencia real mostrada en texto, código, URL descrita o capturas adjuntas.',
    '- No inventes que abriste una URL externa si no puedes navegarla: evalúa la evidencia proporcionada (texto, código, capturas y estructura de la URL) y menciona si falta contexto verificable.',
    '- Si la entrega es superficial, muy corta o no responde al entregable pedido, asigna un puntaje honesto (< 60) y explica exactamente qué falta.',
    '- Asigna veredicto coherente con el puntaje: < 60 => "Necesita base", 60..79 => "Reforzando", >= 80 => "Dominado".',
    '- Devuelve exactamente 1 entrada en rubricBreakdown por cada criterio de la rúbrica enviada.',
    '- Entrega máximo 3 mejoras concretas, priorizadas y ejecutables en la siguiente iteración.',
    '- Cuando score >= 80, genera obligatoriamente el objeto `portfolioDraft` (`title`, `problem`, `solution`, `toolsUsed`, `keyTakeaway`) redactado en tono profesional listo para publicar como Caso de Estudio en GitHub, LinkedIn o Behance. Cuando score < 80, devuelve `portfolioDraft: null`.',
    '- Responde estrictamente en JSON válido siguiendo el esquema definido.',
  ].join('\n')
}

function buildUserPrompt(payload) {
  const {
    moduleName = 'Módulo Multimedia',
    moduleCode = '',
    moduleOrigin = '',
    levelName = '',
    miniProject = {},
    senaRaps = [],
    submissionUrl = '',
    submissionText = '',
    imageCount = 0,
  } = payload

  const rubricLines = (Array.isArray(miniProject.rubrica) ? miniProject.rubrica : [])
    .slice(0, 5)
    .map((c, i) => `${i + 1}. ${c}`)
    .join('\n')

  const rapLines = (Array.isArray(senaRaps) ? senaRaps : [])
    .slice(0, 8)
    .map((r) => `- ${r.id} (${r.estado_oficial}): ${r.descripcion}`)
    .join('\n')

  return [
    `MÓDULO: ${moduleName} (${moduleOrigin} ${moduleCode}) — ${levelName}`,
    '',
    `MINI-PROYECTO: ${miniProject.titulo || 'Entrega práctica del módulo'}`,
    miniProject.escenario ? `ESCENARIO: ${miniProject.escenario}` : '',
    miniProject.retoBase ? `RETO BASE (UNAD): ${miniProject.retoBase}` : '',
    miniProject.plusIndustria ? `PLUS DE INDUSTRIA: ${miniProject.plusIndustria}` : '',
    miniProject.aporteAlPortafolio ? `APORTE AL PROYECTO INTEGRADOR: ${miniProject.aporteAlPortafolio}` : '',
    miniProject.entregable ? `ENTREGABLE ESPERADO: ${miniProject.entregable}` : '',
    '',
    'CRITERIOS DE RÚBRICA (evalúa cada uno como "cumple", "parcial" o "falta"):',
    rubricLines || '1. Cumple el objetivo práctico del módulo\n2. Calidad técnica y orden\n3. Aplicabilidad a portafolio real',
    '',
    rapLines ? `RAPS SENA VINCULADOS:\n${rapLines}\n` : '',
    '--- ENTREGA DEL ESTUDIANTE ---',
    `URL del proyecto: ${submissionUrl ? submissionUrl : '(no proporcionada)'}`,
    `Capturas adjuntas: ${imageCount}`,
    '',
    'Explicación / Solución / Código:',
    submissionText ? submissionText : '(sin texto adicional; evalúa según las capturas/URL adjuntas)',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
}

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    score: { type: 'INTEGER', description: 'Puntaje global de 0 a 100' },
    verdict: {
      type: 'STRING',
      enum: ['Necesita base', 'Reforzando', 'Dominado'],
    },
    summary: {
      type: 'STRING',
      description: 'Resumen breve (2-3 frases) del nivel actual de la entrega',
    },
    rubricBreakdown: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          criterion: { type: 'STRING' },
          status: { type: 'STRING', enum: ['cumple', 'parcial', 'falta'] },
          comment: { type: 'STRING' },
        },
        required: ['criterion', 'status', 'comment'],
      },
    },
    strengths: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    improvements: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    nextStep: {
      type: 'STRING',
      description: 'Siguiente paso profesional concreto para elevar el entregable',
    },
    portfolioDraft: {
      type: 'OBJECT',
      nullable: true,
      description: 'Obligatorio cuando score >= 80: borrador de Caso de Estudio listo para Portafolio; null si score < 80',
      properties: {
        title: { type: 'STRING' },
        problem: { type: 'STRING' },
        solution: { type: 'STRING' },
        toolsUsed: {
          type: 'ARRAY',
          items: { type: 'STRING' },
        },
        keyTakeaway: { type: 'STRING' },
      },
      required: ['title', 'problem', 'solution', 'toolsUsed', 'keyTakeaway'],
    },
  },
  required: [
    'score',
    'verdict',
    'summary',
    'rubricBreakdown',
    'strengths',
    'improvements',
    'nextStep',
  ],
}

function normalizePortfolioDraft(rawDraft, score, body) {
  if (score < 80) return null
  const mp = body?.miniProject || {}
  const fallbackTools = Array.isArray(mp.herramientas) && mp.herramientas.length > 0
    ? mp.herramientas
    : [body?.moduleOrigin || 'UNAD', 'Ingeniería Multimedia']

  const toolsUsed = Array.isArray(rawDraft?.toolsUsed)
    ? rawDraft.toolsUsed.filter((t) => typeof t === 'string' && t.trim()).slice(0, 8)
    : []

  return {
    title:
      typeof rawDraft?.title === 'string' && rawDraft.title.trim()
        ? rawDraft.title.trim()
        : mp.titulo || body?.moduleName || 'Caso de Estudio Multimedia',
    problem:
      typeof rawDraft?.problem === 'string' && rawDraft.problem.trim()
        ? rawDraft.problem.trim()
        : mp.escenario || `Resolver el reto práctico de ${body?.moduleName || 'este módulo'} con estándar profesional.`,
    solution:
      typeof rawDraft?.solution === 'string' && rawDraft.solution.trim()
        ? rawDraft.solution.trim()
        : mp.retoBase || 'Implementación práctica evaluada bajo criterios de ingeniería multimedia e industria.',
    toolsUsed: toolsUsed.length > 0 ? toolsUsed : fallbackTools,
    keyTakeaway:
      typeof rawDraft?.keyTakeaway === 'string' && rawDraft.keyTakeaway.trim()
        ? rawDraft.keyTakeaway.trim()
        : mp.aporteAlPortafolio || 'Consolidación práctica aplicable a proyectos reales y entrevistas remotas.',
  }
}

function normalizeEvaluation(raw, fallbackCriteria, body) {
  const score = Math.max(0, Math.min(100, Math.round(Number(raw?.score) || 0)))
  const derivedVerdict = score >= 80 ? 'Dominado' : score >= 60 ? 'Reforzando' : 'Necesita base'
  const verdict = VERDICTS.has(raw?.verdict) ? raw.verdict : derivedVerdict

  const rawRubric = Array.isArray(raw?.rubricBreakdown) ? raw.rubricBreakdown : []
  const rubricBreakdown =
    rawRubric.length > 0
      ? rawRubric.slice(0, 5).map((item, idx) => ({
          criterion:
            typeof item?.criterion === 'string' && item.criterion.trim()
              ? item.criterion.trim()
              : fallbackCriteria[idx] || `Criterio ${idx + 1}`,
          status: RUBRIC_STATUSES.has(item?.status) ? item.status : 'parcial',
          comment:
            typeof item?.comment === 'string' && item.comment.trim()
              ? item.comment.trim()
              : 'Sin comentario adicional.',
        }))
      : fallbackCriteria.map((criterion) => ({
          criterion,
          status: score >= 80 ? 'cumple' : score >= 60 ? 'parcial' : 'falta',
          comment: 'Evaluado dentro de la valoración global.',
        }))

  const strengths = (Array.isArray(raw?.strengths) ? raw.strengths : [])
    .filter((s) => typeof s === 'string' && s.trim())
    .slice(0, 5)

  const improvements = (Array.isArray(raw?.improvements) ? raw.improvements : [])
    .filter((s) => typeof s === 'string' && s.trim())
    .slice(0, 3)

  return {
    score,
    verdict,
    summary:
      typeof raw?.summary === 'string' && raw.summary.trim()
        ? raw.summary.trim()
        : 'Evaluación completada. Revisa el desglose por criterio y las acciones de mejora.',
    rubricBreakdown,
    strengths: strengths.length > 0 ? strengths : ['Entregaste evidencia concreta para recibir retroalimentación.'],
    improvements:
      improvements.length > 0
        ? improvements
        : ['Documenta tus decisiones técnicas y verifica los 3 criterios de la rúbrica.'],
    nextStep:
      typeof raw?.nextStep === 'string' && raw.nextStep.trim()
        ? raw.nextStep.trim()
        : 'Aplica las mejoras sugeridas y registra una nueva iteración o promueve el proyecto a tu Portafolio.',
    portfolioDraft: normalizePortfolioDraft(raw?.portfolioDraft, score, body),
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({
      error: 'METHOD_NOT_ALLOWED',
      message: 'Este endpoint solo acepta peticiones POST.',
    })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      error: 'MISSING_API_KEY',
      message:
        "Configura GEMINI_API_KEY en Vercel (Environment Variables) para activar la evaluación directa, o usa el botón 'Copiar prompt para Gemini'.",
    })
  }

  const body = await readJsonBody(req)
  if (!body || typeof body !== 'object') {
    return res.status(400).json({
      error: 'INVALID_JSON',
      message: 'El cuerpo de la petición no es un JSON válido.',
    })
  }

  const submissionText = typeof body.submissionText === 'string' ? body.submissionText.trim() : ''
  const submissionUrl = typeof body.submissionUrl === 'string' ? body.submissionUrl.trim() : ''
  const rawImages = Array.isArray(body.images) ? body.images.slice(0, MAX_IMAGES) : []

  const validImages = []
  let totalB64Chars = 0
  for (const img of rawImages) {
    if (!img || typeof img !== 'object') continue
    const mimeType = typeof img.mimeType === 'string' ? img.mimeType.toLowerCase() : ''
    const data = typeof img.data === 'string' ? img.data.replace(/^data:[^;]+;base64,/, '').trim() : ''
    if (!ALLOWED_IMAGE_TYPES.has(mimeType) || !data) continue
    totalB64Chars += data.length
    validImages.push({ mimeType, data })
  }

  if (totalB64Chars > MAX_TOTAL_IMAGE_B64_CHARS) {
    return res.status(413).json({
      error: 'PAYLOAD_TOO_LARGE',
      message: 'Las imágenes superan el tamaño permitido. Intenta subir capturas más ligeras.',
    })
  }

  if (!submissionText && !submissionUrl && validImages.length === 0) {
    return res.status(400).json({
      error: 'EMPTY_SUBMISSION',
      message: 'Incluye al menos texto/código, una URL o una captura de pantalla antes de evaluar.',
    })
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`

  const parts = [
    {
      text: buildUserPrompt({
        ...body,
        submissionText: submissionText.slice(0, 16000),
        submissionUrl: submissionUrl.slice(0, 500),
        imageCount: validImages.length,
      }),
    },
    ...validImages.map((img) => ({
      inline_data: {
        mime_type: img.mimeType,
        data: img.data,
      },
    })),
  ]

  try {
    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildSystemInstruction() }],
        },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
    })

    const geminiJson = await geminiRes.json().catch(() => null)

    if (!geminiRes.ok) {
      const apiMsg = geminiJson?.error?.message || `Error HTTP ${geminiRes.status} de Gemini.`
      if (geminiRes.status === 429) {
        return res.status(429).json({
          error: 'QUOTA_EXCEEDED',
          message:
            'Se alcanzó temporalmente el límite de cuota de Gemini. Intenta de nuevo en unos minutos o usa "Copiar prompt de evaluación para Gemini".',
        })
      }
      if (geminiRes.status === 401 || geminiRes.status === 403) {
        return res.status(502).json({
          error: 'INVALID_API_KEY',
          message:
            'La clave GEMINI_API_KEY configurada en Vercel no es válida o no tiene permisos para este modelo.',
        })
      }
      return res.status(502).json({
        error: 'GEMINI_UPSTREAM_ERROR',
        message: `No se pudo completar la evaluación con Gemini (${apiMsg}). Tu entrega sigue intacta; puedes reintentar o copiar el prompt.`,
      })
    }

    const rawText = geminiJson?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim()

    if (!rawText) {
      return res.status(502).json({
        error: 'EMPTY_AI_RESPONSE',
        message: 'Gemini devolvió una respuesta vacía. Intenta de nuevo en unos segundos.',
      })
    }

    let parsed
    try {
      parsed = JSON.parse(rawText)
    } catch {
      const match = rawText.match(/\{[\s\S]*\}/)
      if (!match) {
        return res.status(502).json({
          error: 'MALFORMED_AI_JSON',
          message: 'La respuesta de Gemini no tuvo el formato JSON esperado. Reintenta la evaluación.',
        })
      }
      parsed = JSON.parse(match[0])
    }

    const fallbackCriteria = Array.isArray(body.miniProject?.rubrica)
      ? body.miniProject.rubrica
      : ['Cumplimiento del objetivo', 'Calidad técnica', 'Preparación para portafolio']

    const evaluation = normalizeEvaluation(parsed, fallbackCriteria, body)
    return res.status(200).json({
      ...evaluation,
      model,
    })
  } catch {
    return res.status(502).json({
      error: 'NETWORK_ERROR',
      message:
        'Error de conexión al contactar la API de Gemini. Tu entrega y capturas se conservan intactas; puedes reintentar o usar "Copiar prompt".',
    })
  }
}
