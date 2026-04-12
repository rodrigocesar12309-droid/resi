import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './OccurrenceList.module.css'

const severidadeColor = { alta: '#ef4444', media: '#f59e0b', baixa: '#22c55e' }
const tipoEmoji = { buraco: '🕳️', sinalizacao: '🚦', alagamento: '💧', calcada: '🧱' }

/**
 * Lista de ocorrências com ordenação.
 * Responsável: Wictor
 * Ao clicar em um item, destaca o pin correspondente no mapa.
 */
export default function OccurrenceList() {
  const { filtered, loading, selectedId, setSelectedId } = useOccurrenceContext()

  if (loading) {
    return <div className={styles.loading}>Carregando ocorrências...</div>
  }

  if (filtered.length === 0) {
    return <div className={styles.empty}>Nenhuma ocorrência encontrada com esses filtros.</div>
  }

  return (
    <div className={styles.list}>
      <p className={styles.header}>Ocorrências ({filtered.length})</p>
      <div className={styles.items}>
        {filtered.map((occ) => (
          <div
            key={occ.id}
            className={`${styles.item} ${selectedId === occ.id ? styles.active : ''}`}
            onClick={() => setSelectedId(occ.id === selectedId ? null : occ.id)}
          >
            <span className={styles.emoji}>{tipoEmoji[occ.tipo] || '📍'}</span>
            <div className={styles.info}>
              <div className={styles.row}>
                <span className={styles.tipo}>{occ.tipo.charAt(0).toUpperCase() + occ.tipo.slice(1)}</span>
                <span
                  className={styles.badge}
                  style={{ background: severidadeColor[occ.severidade] }}
                >
                  {occ.severidade}
                </span>
              </div>
              <p className={styles.endereco}>{occ.endereco}</p>
              <p className={styles.data}>{new Date(occ.data).toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
