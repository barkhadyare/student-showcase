import React from 'react'
import {
    GraduationCap, ShoppingBag, UserRound, ListChecks, BookOpen, Compass, ArrowUpRight
} from 'lucide-react'
import { urlFor } from '../../lib/sanity'

const icons = {
    graduation: GraduationCap,
    shopping: ShoppingBag,
    portfolio: UserRound,
    tasks: ListChecks,
    library: BookOpen,
    travel: Compass
}

export default function ProjectCard({ project }) {
    const Icon = icons[project.icon] || GraduationCap
    const imageUrl = project.image?.asset
        ? urlFor(project.image).width(800).url()
        : null

    return (
        <article className="project-card">
            <div className={'project-art ' + (project.color || 'blue')}>
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={project.title}
                        className="project-image"
                        loading="lazy"
                    />
                ) : (
                    <Icon aria-hidden="true" />
                )}

                <span className="art-circle circle-one" />
                <span className="art-circle circle-two" />
                <div className="art-icon">
                    <Icon size={42} strokeWidth={1.6} />
                </div>
                <span className="art-label">STUDENT PROJECT</span>
            </div>

            <div className="project-body">
                <div className="project-category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                    {(project.tags || []).map(tag => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>
                <div className="project-bottom">
                    <span>By <strong>{project.student}</strong></span>
                    <span className="arrow-bubble" aria-hidden="true">
                        <ArrowUpRight size={18} />
                    </span>
                </div>
            </div>
        </article>
    )
}