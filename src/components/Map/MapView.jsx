// Responsável: Timóteo

import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './MapView.module.css'

const RECIFE_CENTER = [-8.0476, -34.8770]

const severidadeColor = {
  alta: '#ef4444',
  media: '#f59e0b',
  baixa: '#22c55e',
}

function FlyToSelected({ occurrences, selectedId }) {
  const map = useMap()

  useEffect(() => {
    if (!selectedId) return
    const occ = occurrences.find((o) => o.id === selectedId)
    if (occ) map.flyTo([occ.lat, occ.lng], 16, { duration: 0.8 })
  }, [selectedId, occurrences, map])

  return null
}

function formatSeverityLabel(severidade) {
  if (severidade === 'alta') return 'Alta'
  if (severidade === 'media') return 'Média'
  if (severidade === 'baixa') return 'Baixa'
  return severidade
}

function formatTypeLabel(tipo) {
  if (!tipo) return 'Ocorrência'
  return tipo.charAt(0).toUpperCase() + tipo.slice(1)
}

export default function MapView() {
  const { filtered, occurrences, selectedId, setSelectedId } = useOccurrenceContext()

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>Mapa Interativo</h2>
      </div>

      <div className={styles.mapShell}>
        <MapContainer
          center={RECIFE_CENTER}
          zoom={13}
          className={styles.map}
          zoomControl={true}
        >
          {/* ✅ CORREÇÃO AQUI */}
          <TileLayer
  attribution='&copy; OpenStreetMap contributors'
  url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
/>

          <FlyToSelected occurrences={occurrences} selectedId={selectedId} />

          {filtered.map((occ) => {
            const color = severidadeColor[occ.severidade] || '#64748b'
            const isSelected = selectedId === occ.id

            return (
              <CircleMarker
                key={occ.id}
                center={[occ.lat, occ.lng]}
                radius={isSelected ? 10 : 8}
                pathOptions={{
                  color: '#ffffff',
                  fillColor: color,
                  fillOpacity: 0.95,
                  weight: isSelected ? 4 : 3,
                }}
                eventHandlers={{
                  click: () => setSelectedId(occ.id),
                }}
              >
                <Popup className={styles.leafletPopup}>
                  <div className={styles.popup}>
                    <div className={styles.popupTop}>
                      <span className={styles.popupType}>
                        {formatTypeLabel(occ.tipo)}
                      </span>
                      <span
                        className={styles.badge}
                        style={{ backgroundColor: color }}
                      >
                        {formatSeverityLabel(occ.severidade)}
                      </span>
                    </div>

                    <p className={styles.popupAddress}>{occ.endereco}</p>

                    {occ.descricao && (
                      <p className={styles.desc}>{occ.descricao}</p>
                    )}

                    <small className={styles.popupDate}>
                      {new Date(occ.data).toLocaleDateString('pt-BR')}
                    </small>
                  </div>
                </Popup>
              </CircleMarker>
            )
          })}
        </MapContainer>

        <div className={styles.legend}>
          <div className={styles.legendTitle}>Severidade</div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendDot}
              style={{ backgroundColor: '#ef4444' }}
            />
            Alta
          </div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendDot}
              style={{ backgroundColor: '#f59e0b' }}
            />
            Média
          </div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendDot}
              style={{ backgroundColor: '#22c55e' }}
            />
            Baixa
          </div>
        </div>
      </div>
    </section>
  )
}