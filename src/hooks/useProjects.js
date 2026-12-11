import { useCallback, useEffect, useState } from 'react'
import { getProjects } from '../services/projectService.js'

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    getProjects()
      .then((data) => {
        if (active) setProjects(Array.isArray(data) ? data : [])
      })
      .catch((err) => {
        if (active) setError(err?.message || 'Unable to load projects right now.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const retry = useCallback(() => setReloadKey((key) => key + 1), [])

  return { projects, loading, error, retry }
}
