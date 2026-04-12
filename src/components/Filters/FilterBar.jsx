import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './FilterBar.module.css'

const TIPOS = ['todos', 'buraco', 'sinalizacao', 'alagamento', 'calcada']
const SEVERIDADES = ['todos', 'alta', 'media', 'baixa']
const ORDENACOES = [
  { value: 'data', label: 'Mais recente' },
  { value: 'severidade', label: 'Severidade' },
  { value: 'tipo', label: 'Tipo' },
]

/**
 * Barra de filtros global.
 * Responsável: Taywan
 * Controla filtros de tipo, severidade e ordenação via Context.
 */
export default function FilterBar() {
  const { filters, setFilters, sortBy, setSortBy, filtered } = useOccurrenceContext()

  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <label>Tipo</label>
        <select
          value={filters.tipo}
          onChange={(e) => setFilters((f) => ({ ...f, tipo: e.target.value }))}
        >
          {TIPOS.map((t) => (
            <option key={t} value={t}>{t === 'todos' ? 'Todos os tipos' : t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label>Severidade</label>
        <select
          value={filters.severidade}
          onChange={(e) => setFilters((f) => ({ ...f, severidade: e.target.value }))}
        >
          {SEVERIDADES.map((s) => (
            <option key={s} value={s}>{s === 'todos' ? 'Todas' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label>Ordenar</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          {ORDENACOES.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className={styles.count}>
        <span>{filtered.length}</span> ocorrência{filtered.length !== 1 ? 's' : ''}
      </div>
    </div>
  )
}
