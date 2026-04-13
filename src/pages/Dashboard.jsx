import { OccurrenceProvider } from '../context/OccurrenceContext'
import MapView from '../components/Map/MapView'
import FilterBar from '../components/Filters/FilterBar'
import DashboardPanel from '../components/Dashboard/DashboardPanel'
import OccurrenceList from '../components/OccurrenceList/OccurrenceList'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  return (
    <OccurrenceProvider>
      <div className={styles.page}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>
              <img src="./img/logo.png" alt="Logo Sentinela Civil" />
            </span>

            <div className={styles.brandText}>
              <span className={styles.logoText}>Sentinela Civil</span>
              <span className={styles.logoSub}>Vigilância Urbana</span>
            </div>
          </div>
        </header>

        <main className={styles.content}>
          <section className={styles.hero}>
            <h1 className={styles.heroTitle}>Mapa de Ocorrências</h1>
            <p className={styles.heroText}>
              Acompanhe problemas urbanos na sua região
            </p>
          </section>

          <section className={styles.grid}>
            <div className={styles.mapColumn}>
              <MapView />
            </div>

            <aside className={styles.sideColumn}>
              <DashboardPanel />
            </aside>
          </section>

          <section className={styles.filtersSection}>
            <FilterBar />
          </section>

          <section className={styles.listSection}>
            <OccurrenceList />
          </section>
        </main>
      </div>
    </OccurrenceProvider>
  )
}