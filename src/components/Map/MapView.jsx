import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import { useOccurrenceContext } from '../../context/OccurrenceContext'
import styles from './MapView.module.css'

const RECIFE_CENTER = [-8.0476, -34.8770]

// Cores por severidade
const severidadeColor = {
  alta: '#ef4444',
  media: '#f59e0b',
  baixa: '#22c55e',
}

// Move o mapa para o pin selecionado
function FlyToSelected({ occurrences, selectedId }) {
  const map = useMap()
  useEffect(() => {
    if (!selectedId) return
    const occ = occurrences.find((o) => o.id === selectedId)
    if (occ) map.flyTo([occ.lat, occ.lng], 16, { duration: 0.8 })
  }, [selectedId, occurrences, map])
  return null
}

/**
 * Componente do mapa interativo.
 * Responsável: Timóteo
 * Exibe os pins das ocorrências com cores por severidade.
 * Ao clicar em um pin, abre popup com detalhes.
 */
export default function MapView() {
  const { filtered, occurrences, selectedId, setSelectedId } = useOccurrenceContext()

  return (
    <div className={styles.wrapper}>
      <MapContainer
        center={RECIFE_CENTER}
        zoom={13}
        className={styles.map}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToSelected occurrences={occurrences} selectedId={selectedId} />

        {filtered.map((occ) => (
          <CircleMarker
            key={occ.id}
            center={[occ.lat, occ.lng]}
            radius={selectedId === occ.id ? 12 : 8}
            pathOptions={{
              color: severidadeColor[occ.severidade],
              fillColor: severidadeColor[occ.severidade],
              fillOpacity: 0.85,
              weight: selectedId === occ.id ? 3 : 2,
            }}
            eventHandlers={{ click: () => setSelectedId(occ.id) }}
          >
            <Popup>
              {/* TODO (Timóteo): Estilizar este popup conforme design da Victoria */}
              <div className={styles.popup}>
                <strong>{occ.tipo.toUpperCase()}</strong>
                <span className={styles.badge} style={{ background: severidadeColor[occ.severidade] }}>
                  {occ.severidade}
                </span>
                <p>{occ.endereco}</p>
                <p className={styles.desc}>{occ.descricao}</p>
                <small>{new Date(occ.data).toLocaleDateString('pt-BR')}</small>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Legenda */}
      <div className={styles.legend}>
        <span style={{ color: '#ef4444' }}>● Alta</span>
        <span style={{ color: '#f59e0b' }}>● Média</span>
        <span style={{ color: '#22c55e' }}>● Baixa</span>
      </div>
    </div>
  )
}
