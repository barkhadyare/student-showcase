import { client } from '../lib/sanity'
import { projects as sampleProjects } from '../data/projects'
import { resolveColor, resolveIcon } from '../lib/projectMeta'

const query = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  "student": studentName,
  description,
  category,
  "tags": technologies,
  image,
  projectUrl,
  icon,
  color
}`

/** Map CMS or sample data onto the single shape the UI expects. */
function normalizeProject(project, index) {
  const normalized = {
    id: project._id || project.id || `project-${index}`,
    _id: project._id,
    title: project.title || 'Untitled project',
    student: project.student || project.studentName || 'Student',
    category: project.category || 'Student Project',
    description: project.description || '',
    tags: Array.isArray(project.tags) ? project.tags.filter(Boolean) : [],
    image: project.image || null,
    projectUrl: project.projectUrl || null,
  }

  normalized.icon = resolveIcon({ ...normalized, ...project })
  normalized.color = resolveColor({ ...normalized, ...project }, index)
  return normalized
}

function getSampleProjects() {
  return sampleProjects.map(normalizeProject)
}

/** Resolve at `ms`, or reject so a slow CMS never blocks the showcase. */
function withTimeout(promise, ms) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Sanity request timed out')), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

/**
 * Loads projects from Sanity. Falls back to the bundled sample set when the
 * CMS is unreachable or empty, so the showcase never renders blank.
 */
export async function getProjects() {
  try {
    const data = await withTimeout(client.fetch(query), 6000)
    if (Array.isArray(data) && data.length > 0) {
      return data.map(normalizeProject)
    }
    return getSampleProjects()
  } catch (error) {
    console.warn(
      '[Student Showcase] Could not load projects from Sanity — using sample data.',
      error,
    )
    return getSampleProjects()
  }
}
