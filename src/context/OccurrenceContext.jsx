import { createContext, useContext, useState, useMemo } from 'react'
import { useOccurrences } from '../services/useOccurrences'

const OccurrenceContext = createContext(null)
const TIPOS_VALIDOS = ['buraco', 'sinalizacao', 'alagamento', 'calcada']

export function OccurrenceProvider({ children }) {
  const { occurrences, loading, error } = useOccurrences()
  
  // Novos Estados
  const [filters, setFilters] = useState({ nivel: 'todos', tipo: 'todos' })
  const [sortBy, setSortBy] = useState('recentes')
  const [searchTerm, setSearchTerm] = useState('') // Estado da barra de pesquisa

  // Função mágica para remover acentos e deixar tudo minúsculo (evita 99% dos bugs)
  const normalize = (texto) => {
    if (!texto) return '';
    return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  const filtered = useMemo(() => {
    if (!occurrences) return []
    let result = [...occurrences]

    // 1. FILTRO DA BARRA DE PESQUISA (Busca em tudo)
    if (searchTerm.trim() !== '') {
      const term = normalize(searchTerm);
      result = result.filter(o => 
        normalize(o.titulo).includes(term) || 
        normalize(o.descricao).includes(term) || 
        normalize(o.rua || o.logradouro || o.endereco).includes(term)
      )
    }

    // 2. FILTRO DE NÍVEL / URGÊNCIA (Blindado)
    if (filters.nivel !== 'todos') {
      result = result.filter((o) => {
        // Ele tenta achar a urgência em qualquer nome possível que venha do banco
        const valorNivel = o.nivel || o.gravidade || o.severidade || o.prioridade || o.urgencia || '';
        return normalize(valorNivel) === normalize(filters.nivel);
      })
    }

    // 3. FILTRO DE TIPO
    if (filters.tipo !== 'todos') {
      if (filters.tipo === 'outros') {
        result = result.filter((o) => !TIPOS_VALIDOS.includes(normalize(o.tipo)))
      } else {
        result = result.filter((o) => normalize(o.tipo) === normalize(filters.tipo))
      }
    }

    // 4. ORDENAÇÃO (Ruas e Datas)
    result.sort((a, b) => {
      // Pega o nome da rua de onde quer que ela esteja no seu banco
      const ruaA = normalize(a.rua || a.logradouro || a.endereco || a.local || '');
      const ruaB = normalize(b.rua || b.logradouro || b.endereco || b.local || '');

      if (sortBy === 'rua-az') return ruaA.localeCompare(ruaB);
      if (sortBy === 'rua-za') return ruaB.localeCompare(ruaA);
      if (sortBy === 'antigos') return new Date(a.data) - new Date(b.data);
      return new Date(b.data) - new Date(a.data); // Padrão: Recentes
    })

    return result
  }, [occurrences, filters, sortBy, searchTerm]) // searchTerm adicionado aqui!

  return (
    <OccurrenceContext.Provider value={{ 
      filtered, loading, error, 
      filters, setFilters, 
      sortBy, setSortBy,
      searchTerm, setSearchTerm // Exportando a pesquisa
    }}>
      {children}
    </OccurrenceContext.Provider>
  )
}

export const useOccurrenceContext = () => useContext(OccurrenceContext)