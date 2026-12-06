import React from 'react';
import { FolderKanban, Users, Shapes } from 'lucide-react';

export default function Statistics({ projects }) {
    const stats = [
        { icon: FolderKanban, value: projects.length, label: 'Creative Projects' },
        { icon: Users, value: new Set(projects.map(p => p.student)).size, label: 'Talented Students' },
        { icon: Shapes, value: new Set(projects.map(p => p.category)).size, label: 'Project Categories' }
    ];

    return (
        <section className="stats container">
            {stats.map(({ icon: Icon, value, label }) => (
                <div className="stat" key={label}>
                    <span className="stat-icon">
                        <Icon size={22} />
                    </span>
                    <div>
                        <strong>{value.toString().padStart(2, '0')}+</strong>
                        <span>{label}</span>
                    </div>
                </div>
            ))}
        </section>
    );
}