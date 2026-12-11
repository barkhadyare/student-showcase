import {
  GraduationCap,
  ShoppingBag,
  UserRound,
  ListChecks,
  BookOpen,
  Compass,
  ArrowUpRight,
} from 'lucide-react'
import { urlFor } from '../../lib/sanity'
import { resolveColor, resolveIcon } from '../../lib/projectMeta'

const icons = {
  graduation: GraduationCap,
  shopping: ShoppingBag,
  portfolio: UserRound,
  tasks: ListChecks,
  library: BookOpen,
  travel: Compass,
}

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function ProjectCard({ project, index = 0 }) {
  const Icon = icons[resolveIcon(project)] || GraduationCap
  const color = resolveColor(project, index)
  const hasLink = Boolean(project.projectUrl)

  const imageUrl = project.image?.asset
    ? urlFor(project.image)
        .width(900)
        .height(620)
        .fit('crop')
        .auto('format')
        .quality(80)
        .url()
    : null

  return (
    <article
      className={`project-card color-${color}`}
      style={{ '--delay': `${Math.min(index, 8) * 70}ms` }}
    >
      <div className="project-art">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${project.title} preview`}
            className="project-image"
            loading="lazy"
          />
        ) : (
          <div className="art-fallback" aria-hidden="true">
            <Icon size={54} strokeWidth={1.4} />
          </div>
        )}

        <span className="art-glow" aria-hidden="true" />
        <span className="art-badge">{project.category || 'Student Project'}</span>
        {hasLink && (
          <span className="art-open" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        )}
      </div>

      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {project.tags?.length > 0 && (
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <div className="project-bottom">
          <span className="student">
            <span className="student-avatar" aria-hidden="true">
              {getInitials(project.student)}
            </span>
            <span>
              By <strong>{project.student}</strong>
            </span>
          </span>
          <span className="arrow-bubble" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>

      {hasLink && (
        <a
          className="card-link"
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="sr-only">Open {project.title} in a new tab</span>
        </a>
      )}
    </article>
  )
}
