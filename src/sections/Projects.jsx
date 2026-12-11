import { useMemo, useState } from 'react'
import { FolderSearch, RotateCcw, Sparkles } from 'lucide-react'
import ProjectCard from '../components/projects/ProjectCard.jsx'

function SkeletonGrid() {
  return (
    <div className="projects-grid" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="project-skeleton" key={index}>
          <div className="skeleton-art" />
          <div className="skeleton-body">
            <div className="skeleton-line w-30" />
            <div className="skeleton-line w-80" />
            <div className="skeleton-line w-60" />
            <div className="skeleton-line w-40" />
          </div>
        </div>
      ))}
    </div>
  )
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="empty-state" role="alert">
      <span className="empty-icon">
        <RotateCcw size={22} />
      </span>
      <h3>We couldn&apos;t load the projects</h3>
      <p>{message || 'Please check your connection and try again.'}</p>
      {onRetry && (
        <button type="button" className="button primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}

export default function Projects({ projects = [], loading, error, onRetry }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects],
  )

  const visibleProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [projects, activeCategory],
  )

  const showFilters = !loading && !error && categories.length > 2

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">
            <Sparkles size={14} /> Our creative work
          </span>
          <h2 id="projects-title">
            Student <span className="gradient-text">Projects</span>
          </h2>
          <p>Explore innovative ideas created by talented students.</p>
        </div>

        {showFilters && (
          <div className="filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'is-active' : undefined}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <SkeletonGrid />
        ) : error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : visibleProjects.length > 0 ? (
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project._id || project.id || project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <FolderSearch size={22} />
            </span>
            <h3>No projects here yet</h3>
            <p>New student work is on the way. Check back soon.</p>
          </div>
        )}
      </div>
    </section>
  )
}
