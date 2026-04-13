import { useMemo } from 'react'
import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './DashboardPanel.module.css'

/**
 * Painel de indicadores.
 * Responsável: Rodrigo
 * Exibe totais gerais, por tipo e por severidade.
 * Os números refletem os filtros ativos.
 */
export default function DashboardPanel() {
  const { filtered } = useOccurrenceContext()

  const stats = useMemo(() => {
    const porSeveridade = { alta: 0, media: 0, baixa: 0 }
    const porTipo = {}

    filtered.forEach((o) => {
      porSeveridade[o.severidade] = (porSeveridade[o.severidade] || 0) + 1
      porTipo[o.tipo] = (porTipo[o.tipo] || 0) + 1
    })

    return { total: filtered.length, porSeveridade, porTipo }
  }, [filtered])

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>Estatísticas</h3>

      {/* Total geral */}
      <div className={styles.totalCard}>
        <span className={styles.totalNum}>{stats.total}</span>
        <span className={styles.totalLabel}>ocorrências</span>
      </div>

      {/* Por severidade */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Por Severidade</p>
        <div className={styles.cards}>
          <div className={`${styles.card} ${styles.alta}`}>
            <span className={styles.num}>{stats.porSeveridade.alta}</span>
            <span className={styles.label}>Alta</span>
          </div>
          <div className={`${styles.card} ${styles.media}`}>
            <span className={styles.num}>{stats.porSeveridade.media}</span>
            <span className={styles.label}>Média</span>
          </div>
          <div className={`${styles.card} ${styles.baixa}`}>
            <span className={styles.num}>{stats.porSeveridade.baixa}</span>
            <span className={styles.label}>Baixa</span>
          </div>
        </div>
      </div>

      {/* Por tipo */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Por Tipo</p>
        <div className={styles.tipoList}>
          {Object.entries(stats.porTipo).map(([tipo, count]) => (
            <div key={tipo} className={styles.tipoRow}>
              <span className={styles.tipoName}>{tipo.charAt(0).toUpperCase() + tipo.slice(1)}</span>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  style={{ width: `${(count / stats.total) * 100}%` }}
                />
              </div>
              <span className={styles.tipoCount}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
