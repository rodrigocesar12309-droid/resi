import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './FilterBar.module.css'

export default function FilterBar() {
  const { filters, setFilters, sortBy, setSortBy, searchTerm, setSearchTerm, filtered } = useOccurrenceContext()

  return (
    <div className={styles.container}>
      
      {/* NOVA BARRA DE PESQUISA */}
      <div className={styles.searchWrapper}>
        <input 
          type="text" 
          placeholder="Pesquisar por título, descrição ou rua..." 
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className={styles.filterGrid}>
        <div className={styles.field}>
          <label>Tipo</label>
          <select className={styles.select} value={filters.tipo} onChange={(e) => setFilters(f => ({...f, tipo: e.target.value}))}>
            <option value="todos">Todos</option>
            <option value="buraco">Buracos</option>
            <option value="sinalizacao">Sinalização</option>
            <option value="alagamento">Alagamento</option>
            <option value="calcada">Calçadas</option>
            <option value="outros">Outros</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>Urgência</label>
          <select className={styles.select} value={filters.nivel} onChange={(e) => setFilters(f => ({...f, nivel: e.target.value}))}>
            <option value="todos">Todos os níveis</option>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>Ordenar por Rua</label>
          <select className={styles.select} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="recentes">Mais Recentes</option>
            <option value="antigos">Mais Antigos</option>
            <option value="rua-az">Nome da Rua (A - Z)</option>
            <option value="rua-za">Nome da Rua (Z - A)</option>
          </select>
        </div>
      </div>

      <div className={styles.info}>
        Total: <strong>{filtered.length}</strong> ocorrências encontradas
      </div>
    </div>
  )
}