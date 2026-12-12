
<script lang="ts" setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { points } from '../data/points'

// Riferimento al contenitore HTML della mappa
const mapContainer = ref<HTMLDivElement | null>(null)

// Istanza Leaflet
let map: L.Map | null = null

// Marker creati
const markers = new Map<number, L.Marker>()

// Centro iniziale della città: Battipaglia
const cityCenter: L.LatLngExpression = [40.616667, 14.966667]

// Zoom iniziale
const initialZoom = 16

// Ricerca
const searchQuery = ref('')

// Categoria selezionata
const selectedCategory = ref('Tutti')

// Categorie disponibili
const categories = computed(() => {
  return ['Tutti', ...new Set(points.map(point => point.category))]
})

// Punti filtrati
const filteredPoints = computed(() => {
  return points.filter(point => {
    const matchesCategory =
      selectedCategory.value === 'Tutti' ||
      point.category === selectedCategory.value

    const matchesSearch =
      point.name.toLowerCase().includes(searchQuery.value.toLowerCase())

    return matchesCategory && matchesSearch
  })
})

// Icone in base alla categoria
function createMarkerIcon(category: string) {
  let icon = 'bi-geo-alt-fill'

  switch (category) {
    case 'Monumenti':
      icon = 'bi-bank'
      break

    case 'Cultura':
      icon = 'bi-book'
      break

    case 'Natura':
      icon = 'bi-tree-fill'
      break

    case 'Ristoranti':
      icon = 'bi-cup-hot-fill'
      break

    case 'Servizi':
      icon = 'bi-building'
      break
  }

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-content">
        <i class="bi ${icon}"></i>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  })
}

// Creazione popup
function createPopup(point: typeof points[number]) {
  const container = document.createElement('div')
  container.className = 'map-popup'

  if (point.image) {
    const image = document.createElement('img')
    image.src = point.image
    image.alt = point.name
    image.className = 'popup-image'
    container.appendChild(image)
  }

  const title = document.createElement('h5')
  title.textContent = point.name

  const description = document.createElement('p')
  description.textContent = point.description

  const category = document.createElement('small')
  category.textContent = point.category

  container.append(title, description, category)

  return container
}

// Creazione di tutti i marker
function createMarkers() {
  if (!map) return

  points.forEach(point => {
    const marker = L.marker(
      [point.lat, point.lng],
      {
        icon: createMarkerIcon(point.category)
      }
    )

    marker.bindPopup(createPopup(point))

    markers.set(point.id, marker)
  })

  updateMarkers()
}

// Aggiornamento marker in base ai filtri
function updateMarkers() {
  if (!map) return

  // Rimuove tutti i marker dalla mappa
  markers.forEach(marker => {
    marker.remove()
  })

  // Aggiunge solamente i marker filtrati
  filteredPoints.value.forEach(point => {
    const marker = markers.get(point.id)

    if (marker) {
      marker.addTo(map!)
    }
  })
}

// Selezione di un punto dalla lista
function focusPoint(point: typeof points[number]) {
  if (!map) return

  const marker = markers.get(point.id)

  if (!marker) return

  map.flyTo([point.lat, point.lng], 17, {
    duration: 1
  })

  marker.openPopup()
}

// Torna al centro della città
function resetMap() {
  map?.flyTo(cityCenter, initialZoom, {
    duration: 1
  })
}

// Geolocalizzazione
function locateUser() {
  if (!map) return

  map.locate({
    setView: true,
    maxZoom: 17,
    enableHighAccuracy: true
  })
}

// Gestione geolocalizzazione
function onLocationFound(event: L.LocationEvent) {
  if (!map) return

  L.circleMarker(event.latlng, {
    radius: 9,
    color: '#ffffff',
    weight: 3,
    fillColor: '#2672c9',
    fillOpacity: 1
  })
    .addTo(map)
    .bindPopup('Ti trovi qui!')
}

// Errore geolocalizzazione
function onLocationError() {
  alert('Impossibile recuperare la tua posizione.')
}

// Aggiornamento automatico dei marker quando cambiano i filtri
import { watch } from 'vue'

watch([selectedCategory, searchQuery], () => {
  updateMarkers()
})

// Inizializzazione mappa
onMounted(() => {
  if (!mapContainer.value) return

  map = L.map(mapContainer.value).setView(
    cityCenter,
    initialZoom
  )

  // Cartografia OpenStreetMap
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  // Creazione marker
  createMarkers()

  // Eventi geolocalizzazione
  map.on('locationfound', onLocationFound)
  map.on('locationerror', onLocationError)
})

// Pulizia componente
onBeforeUnmount(() => {
  map?.remove()
  map = null
  markers.clear()
})
</script>

<template>
  <div class="map-wrapper">

    <!-- MAPPA -->
    <div ref="mapContainer" class="city-map"></div>

    <!-- HEADER -->
    <div class="map-header">
      <div class="brand">
        <div class="brand-icon">
          <i class="bi bi-geo-alt-fill"></i>
        </div>

        <div>
          <h1>Battipaglia</h1>
          <p>Esplora la città</p>
        </div>
      </div>

      <button class="reset-button" @click="resetMap">
        <i class="bi bi-crosshair"></i>
        <span>Centra mappa</span>
      </button>
    </div>

    <!-- SIDEBAR -->
    <aside class="map-sidebar">

      <!-- RICERCA -->
      <div class="search-box">
        <i class="bi bi-search"></i>

        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cerca un luogo..."
        />

        <button
          v-if="searchQuery"
          @click="searchQuery = ''"
          aria-label="Cancella ricerca"
        >
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- CATEGORIE -->
      <div class="categories">
        <h3>Categorie</h3>

        <div class="category-list">
          <button
            v-for="category in categories"
            :key="category"
            :class="{ active: selectedCategory === category }"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <!-- ELENCO LUOGHI -->
      <div class="places-section">
        <div class="places-heading">
          <h3>Punti di interesse</h3>
          <span>{{ filteredPoints.length }}</span>
        </div>

        <div class="places-list">
          <button
            v-for="point in filteredPoints"
            :key="point.id"
            class="place-item"
            @click="focusPoint(point)"
          >
            <div class="place-icon">
              <i class="bi bi-geo-alt-fill"></i>
            </div>

            <div class="place-info">
              <strong>{{ point.name }}</strong><br>
              <small>{{ point.category }}</small>
            </div>

            <i class="bi bi-chevron-right"></i>
          </button>

          <p v-if="filteredPoints.length === 0" class="empty-message">
            Nessun luogo trovato.
          </p>
        </div>
      </div>

      <!-- FOOTER SIDEBAR -->
      <div class="sidebar-footer">
        <i class="bi bi-map"></i>
        {{ filteredPoints.length }} luoghi disponibili
      </div>

    </aside>

    <!-- PULSANTE GEOLOCALIZZAZIONE -->
    <button
      class="location-button"
      @click="locateUser"
      aria-label="Trova la mia posizione"
      title="Trova la mia posizione"
    >
      <i class="bi bi-crosshair"></i>
    </button>

  </div>
</template>
