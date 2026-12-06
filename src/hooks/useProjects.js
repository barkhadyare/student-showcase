import { useEffect, useState } from 'react';
import { getProjects } from '../services/projectService.js';
export function useProjects() {
 const [projects,setProjects]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState(null);
 useEffect(()=>{let active=true;getProjects().then(data=>{if(active)setProjects(data)}).catch(err=>{if(active)setError(err.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);
 return {projects,loading,error};
}
