
import React from 'react';
import ProjectCard from '../components/projects/ProjectCard.jsx';

export default function Projects({ projects = [], loading, error }) {
    if (loading) return <p>Loading projects...</p>;
    if (error) return <p>{error}</p>;

    return (
        <section className="projects-section" id="projects">
            <div className="container">
                <div className="section-heading">
                    <span className="eyebrow">OUR CREATIVE WORK</span>
                    <h2>Student Projects</h2>
                    <p>Explore innovative ideas created by talented students.</p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project._id || index}
                            project={project}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
