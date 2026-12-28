export const ORIGIN_CONFIG = {
  UNAD: {
    label: 'UNAD',
    badge: 'border-indigo-400/25 bg-indigo-500/12 text-indigo-300',
  },
  EXTRA: {
    label: 'EXTRA',
    badge: 'border-cyan-400/25 bg-cyan-500/12 text-cyan-300',
  },
  SENA: {
    label: 'SENA',
    badge: 'border-emerald-400/25 bg-emerald-500/12 text-emerald-300',
  },
}

export const MODULE_STATUS_CONFIG = {
  pendiente: {
    label: 'Pendiente',
    dot: 'bg-zinc-500',
    badge: 'bg-zinc-800/80 text-zinc-300 border-white/10',
    activeBtn: 'bg-zinc-800 text-zinc-100 border-zinc-600 shadow-xs',
  },
  reforzando: {
    label: 'Reforzando',
    dot: 'bg-amber-400',
    badge: 'bg-amber-500/12 text-amber-300 border-amber-400/25',
    activeBtn: 'bg-amber-500/15 text-amber-200 border-amber-400/45 shadow-xs',
  },
  dominado: {
    label: 'Dominado',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
    activeBtn: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/45 shadow-xs',
  },
}

export const RAP_LEVEL_CONFIG = {
  por_reforzar: {
    label: 'Por reforzar',
    short: 'Por reforzar',
    dot: 'bg-rose-400',
    badge: 'bg-rose-500/12 text-rose-300 border-rose-400/25',
    activeBtn: 'bg-rose-500/15 text-rose-200 border-rose-400/45',
  },
  intermedio: {
    label: 'Intermedio',
    short: 'Intermedio',
    dot: 'bg-amber-400',
    badge: 'bg-amber-500/12 text-amber-300 border-amber-400/25',
    activeBtn: 'bg-amber-500/15 text-amber-200 border-amber-400/45',
  },
  dominado: {
    label: 'Dominado',
    short: 'Dominado',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
    activeBtn: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/45',
  },
  pendiente: {
    label: 'Sin evaluar',
    short: 'Sin evaluar',
    dot: 'bg-zinc-500',
    badge: 'bg-zinc-800/80 text-zinc-400 border-white/10',
    activeBtn: 'bg-zinc-800 text-zinc-200 border-zinc-600',
  },
}

export const SENA_CATEGORY_LABELS = {
  tecnica: { label: 'Técnica', cls: 'bg-indigo-500/12 text-indigo-300 border-indigo-400/25' },
  ingles: { label: 'Inglés', cls: 'bg-violet-500/12 text-violet-300 border-violet-400/25' },
  transversal: { label: 'Transversal', cls: 'bg-zinc-800/90 text-zinc-300 border-white/10' },
  negocio: { label: 'Negocio', cls: 'bg-amber-500/12 text-amber-300 border-amber-400/25' },
  practica: { label: 'Práctica', cls: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25' },
}

export function isValidHttpsUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim()
  if (!trimmed) return false
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' && parsed.hostname.includes('.')
  } catch {
    return false
  }
}
