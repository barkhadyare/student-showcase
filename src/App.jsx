import React from 'react';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Statistics from './sections/Statistics.jsx';
import Projects from './sections/Projects.jsx';
import About from './sections/About.jsx';
import { useProjects } from './hooks/useProjects.js';
export default function App() { const { projects, loading, error } = useProjects(); return <><Header /><main><Hero /><Statistics projects={projects} /><Projects projects={projects} loading={loading} error={error} /><About /></main><Footer /></> }
