import React from 'react';
import { Layers3, Github } from 'lucide-react';
export default function Footer() { return <footer className="footer"><div className="container footer-inner"><div className="brand"><span className="brand-icon"><Layers3 size={18} /></span>Student<span className="brand-accent">Showcase</span></div><p>Built to learn. Designed to inspire.</p><span>© {new Date().getFullYear()} Student Showcase</span></div></footer> }
