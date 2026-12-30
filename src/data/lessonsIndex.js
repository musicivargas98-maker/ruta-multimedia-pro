import { NIVEL_0_CONTENT } from './nivel0.js'
import { NIVEL_1_CONTENT } from './nivel1.js'
import { NIVEL_2_CONTENT } from './nivel2.js'
import { NIVEL_3_CONTENT } from './nivel3.js'
import { NIVEL_4_CONTENT } from './nivel4.js'

export const LESSONS_BY_LEVEL = {
  0: NIVEL_0_CONTENT,
  1: NIVEL_1_CONTENT,
  2: NIVEL_2_CONTENT,
  3: NIVEL_3_CONTENT,
  4: NIVEL_4_CONTENT,
}

export const ALL_MODULE_CONTENT = {
  ...NIVEL_0_CONTENT,
  ...NIVEL_1_CONTENT,
  ...NIVEL_2_CONTENT,
  ...NIVEL_3_CONTENT,
  ...NIVEL_4_CONTENT,
}

/**
 * Returns the rich authored content for a module if available, or null when
 * detailed educational content for that level/module has not been loaded yet.
 */
export function getModuleContent(moduleId) {
  return ALL_MODULE_CONTENT[moduleId] || null
}
