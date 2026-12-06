import React from 'react';
import { Layers3, ArrowUpRight } from 'lucide-react';
export default function Header() { return <header className="header"><div className="container nav"><a className="brand" href="#home"><span className="brand-icon"><Layers3 size={21} /></span><span>Student<span className="brand-accent">Showcase</span></span></a><nav aria-label="Main navigation"><a href="#home">Home</a><a href="#projects">Projects</a><a href="#about">About</a></nav><a className="nav-cta" href="#projects">Explore Projects <ArrowUpRight size={16} /></a></div></header> }
