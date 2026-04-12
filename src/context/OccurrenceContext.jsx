import { createContext, useContext, useState, useMemo } from 'react'
import { useOccurrences } from '../services/useOccurrences'

const OccurrenceContext = createContext(null)

/**
 * Provider global que compartilha dados e filtros entre todos os componentes.
 * Envolve o App inteiro para evitar prop drilling.
 */
export function OccurrenceProvider({ children }) {
  const { occurrences, loading, error } = useOccurrences()

  const [filters, setFilters] = useState({ tipo: 'todos', severidade: 'todos' })
  const [sortBy, setSortBy] = useState('data') // 'data' | 'severidade' | 'tipo'
  const [selectedId, setSelectedId] = useState(null)

  const severidadeOrder = { alta: 0, media: 1, baixa: 2 }

  const filtered = useMemo(() => {
    let result = [...occurrences]

    if (filters.tipo !== 'todos') {
      result = result.filter((o) => o.tipo === filters.tipo)
    }
    if (filters.severidade !== 'todos') {
      result = result.filter((o) => o.severidade === filters.severidade)
    }

    result.sort((a, b) => {
      if (sortBy === 'severidade') return severidadeOrder[a.severidade] - severidadeOrder[b.severidade]
      if (sortBy === 'tipo') return a.tipo.localeCompare(b.tipo)
      return new Date(b.data) - new Date(a.data) // mais recente primeiro
    })

    return result
  }, [occurrences, filters, sortBy])

  return (
    <OccurrenceContext.Provider
      value={{ occurrences, filtered, loading, error, filters, setFilters, sortBy, setSortBy, selectedId, setSelectedId }}
    >
      {children}
    </OccurrenceContext.Provider>
  )
}

export function useOccurrenceContext() {
  const ctx = useContext(OccurrenceContext)
  if (!ctx) throw new Error('useOccurrenceContext deve ser usado dentro de OccurrenceProvider')
  return ctx
}
