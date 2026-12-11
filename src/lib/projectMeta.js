const ICON_RULES = [
  { test: /shop|e-?commerce|store|checkout/i, icon: 'shopping' },
  { test: /portfolio|personal|personal website/i, icon: 'portfolio' },
  { test: /task|productiv|todo|planner/i, icon: 'tasks' },
  { test: /library|book|catalog/i, icon: 'library' },
  { test: /travel|tour|destination|guide/i, icon: 'travel' },
  { test: /school|education|management|dashboard|web/i, icon: 'graduation' },
]

export const PROJECT_ICONS = [
  'graduation',
  'shopping',
  'portfolio',
  'tasks',
  'library',
  'travel',
]

export const PROJECT_COLORS = [
  'blue',
  'violet',
  'green',
  'orange',
  'teal',
  'rose',
]

/** Pick an icon key for a project, deriving one from its category when missing. */
export function resolveIcon(project) {
  if (project?.icon && PROJECT_ICONS.includes(project.icon)) return project.icon

  const text = `${project?.category ?? ''} ${project?.title ?? ''}`
  for (const rule of ICON_RULES) {
    if (rule.test.test(text)) return rule.icon
  }
  return 'graduation'
}

/** Pick a stable accent colour for a project so CMS content never looks identical. */
export function resolveColor(project, index = 0) {
  if (project?.color) return project.color

  const seed = `${project?.category ?? ''}${project?.title ?? ''}`
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  return PROJECT_COLORS[(hash + index) % PROJECT_COLORS.length]
}
