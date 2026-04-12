import { useState, useEffect } from 'react'
import data from './occurrences.json'

/**
 * Hook para buscar as ocorrências viárias.
 * Atualmente usa mock local (occurrences.json).
 * Para usar API real, troque o conteúdo do fetchData por:
 *   const res = await axios.get('https://sua-api.com/occurrences')
 *   setOccurrences(res.data)
 */
export function useOccurrences() {
  const [occurrences, setOccurrences] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simula delay de rede (remover em produção com API real)
        await new Promise((resolve) => setTimeout(resolve, 300))
        setOccurrences(data)
      } catch (err) {
        setError('Erro ao carregar ocorrências.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return { occurrences, loading, error }
}
