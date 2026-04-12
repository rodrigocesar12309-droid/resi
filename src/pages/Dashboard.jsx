import { OccurrenceProvider } from '../context/OccurrenceContext'
import MapView from '../components/Map/MapView'
import FilterBar from '../components/Filters/FilterBar'
import DashboardPanel from '../components/Dashboard/DashboardPanel'
import OccurrenceList from '../components/OccurrenceList/OccurrenceList'
import styles from './Dashboard.module.css'

/**
 * Página principal do RiseUp.
 * Layout: Header + área principal (mapa + sidebar)
 */
export default function Dashboard() {
  return (
    <OccurrenceProvider>
      <div className={styles.layout}>

        {/* Header */}
        <header className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🚧</span>
            <span className={styles.logoText}>RiseUp</span>
            <span className={styles.logoSub}>Irregularidades Viárias · Recife</span>
          </div>
          <FilterBar />
        </header>

        {/* Corpo principal */}
        <main className={styles.main}>

          {/* Mapa (área central) */}
          <section className={styles.mapArea}>
            <MapView />
          </section>

          {/* Sidebar (painel + lista) */}
          <aside className={styles.sidebar}>
            <DashboardPanel />
            <OccurrenceList />
          </aside>

        </main>
      </div>
    </OccurrenceProvider>
  )
}
