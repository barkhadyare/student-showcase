import { FolderKanban, Users, Shapes } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp.js'

function StatItem({ icon: Icon, value, label, delay }) {
  const count = useCountUp(value)

  return (
    <div className="stat" data-reveal style={{ '--delay': `${delay}ms` }}>
      <span className="stat-icon">
        <Icon size={22} />
      </span>
      <div className="stat-value">
        <strong>
          {String(count).padStart(2, '0')}
          <span className="stat-plus">+</span>
        </strong>
        <span>{label}</span>
      </div>
    </div>
  )
}

export default function Statistics({ projects = [] }) {
  const stats = [
    { icon: FolderKanban, value: projects.length, label: 'Creative Projects' },
    {
      icon: Users,
      value: new Set(projects.map((project) => project.student)).size,
      label: 'Talented Students',
    },
    {
      icon: Shapes,
      value: new Set(projects.map((project) => project.category)).size,
      label: 'Project Categories',
    },
  ]

  return (
    <section className="stats container" aria-label="Showcase statistics">
      {stats.map((stat, index) => (
        <StatItem key={stat.label} {...stat} delay={index * 100} />
      ))}
    </section>
  )
}
