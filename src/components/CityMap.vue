
<script lang="ts" setup>
import { onMounted, onBeforeUnmount, ref, computed, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { points, type PointOfInterest } from '../data/points'

// Riferimento al contenitore della mappa
let mapContainer = ref<HTMLDivElement | null>(null)

let map: L.Map | null = null
let markers = new Map<number, L.Marker>()
let userMarker: L.CircleMarker | null = null

// Configurazione iniziale della mappa
let cityCenter: L.LatLngExpression = [
  40.60803621833906,
  14.982242282143753
]

let initialZoom = 15

// Stato dell'interfaccia
let searchQuery = ref('')
let selectedCategory = ref('Tutti')
let isSidebarOpen = ref(false)
let isBannerOpen = ref(true)

// Apertura e chiusura della sidebar
function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

// Apertura e chiusura del banner informativo
function toggleBanner() {
  isBannerOpen.value = !isBannerOpen.value
}

// Categorie disponibili
let categories = computed(() => [
  'Tutti',
  ...new Set(points.map(point => point.category))
])

// Enti filtrati per categoria e ricerca
let filteredPoints = computed(() => {
  return points.filter(point => {
    let matchesCategory =
      selectedCategory.value === 'Tutti' ||
      point.category === selectedCategory.value

    let matchesSearch = point.name
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase().trim())

    return matchesCategory && matchesSearch
  })
})

// Creazione delle icone personalizzate dei marker
function createMarkerIcon(category: string): L.DivIcon {
  let iconClass = 'bi-geo-alt-fill'

  switch (category) {
    case 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE':
      iconClass = 'bi-people-fill'
      break

    case 'AMBIENTE E TUTELA DEGLI ANIMALI':
      iconClass = 'bi-tree-fill'
      break

    case 'ASSISTENZA SOCIALE E INCLUSIONE':
      iconClass = 'bi-heart-fill'
      break

    case 'COOPERAZIONE SOCIALE E SERVIZI ALLA PERSONA':
      iconClass = 'bi-person-hearts'
      break

    case 'CULTURA, ARTE, MUSICA E SPETTACOLO':
      iconClass = 'bi-palette-fill'
      break

    case 'DIRITTI, CITTADINANZA E RAPPRESENTANZA':
      iconClass = 'bi-megaphone-fill'
      break

    case 'ISTRUZIONE, FORMAZIONE E RICERCA':
      iconClass = 'bi-mortarboard-fill'
      break

    case 'RELIGIONE E COMUNITÀ':
      iconClass = 'bi-building-fill'
      break

    case 'SALUTE, SOCCORSO E PREVENZIONE':
      iconClass = 'bi-hospital-fill'
      break

    case 'TURISMO, TERRITORIO E PROMOZIONE LOCALE':
      iconClass = 'bi-geo-alt-fill'
      break

    case 'VOLONTARIATO, PROTEZIONE CIVILE E SOLIDARIETÀ':
      iconClass = 'bi-shield-fill-check'
      break
  }

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-content">
        <i class="bi ${iconClass}"></i>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  })
}

// URL per raggiungere un ente tramite Google Maps
function getGoogleMapsUrl(point: PointOfInterest): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lng}`
}

// Creazione del contenuto dei popup
function createPopup(point: PointOfInterest): HTMLElement {
  let container = document.createElement('div')
  container.className = 'map-popup'

  if (point.image) {
    let image = document.createElement('img')

    image.src = point.image
    image.alt = point.name
    image.className = 'popup-image'

    container.appendChild(image)
  }

  let title = document.createElement('h4')
  title.textContent = point.name

  let description = document.createElement('h6')
  description.textContent = point.description

  let category = document.createElement('small')
  category.textContent = point.category

  let link = document.createElement('a')

  link.href = getGoogleMapsUrl(point)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.className = 'popup-route-button'

  let icon = document.createElement('i')
  icon.className = 'bi bi-sign-turn-right-fill'

  let text = document.createElement('span')
  text.textContent = 'Percorso'

  link.append(icon, text)

  container.append(title, description, category, link)

  return container
}

// Creazione dei marker
function createMarkers() {
  if (!map) return

  points.forEach(point => {
    let marker = L.marker([point.lat, point.lng], {
      icon: createMarkerIcon(point.category)
    })

    marker.bindPopup(createPopup(point))

    markers.set(point.id, marker)
  })

  updateMarkers()
}

// Aggiornamento dei marker in base ai filtri
function updateMarkers() {
  if (!map) return

  markers.forEach(marker => {
    marker.remove()
  })

  filteredPoints.value.forEach(point => {
    let marker = markers.get(point.id)

    if (marker) {
      marker.addTo(map!)
    }
  })
}

// Selezione di un ente dalla sidebar
function focusPoint(point: PointOfInterest) {
  if (!map) return

  let marker = markers.get(point.id)

  if (!marker) return

  map.flyTo(
    [point.lat, point.lng],
    17,
    { duration: 1 }
  )

  marker.openPopup()

  isSidebarOpen.value = false
}

// Ripristino della visualizzazione iniziale
function resetMap() {
  map?.flyTo(
    cityCenter,
    initialZoom,
    { duration: 1 }
  )
}

// Geolocalizzazione dell'utente
function locateUser() {
  if (!map) return

  map.locate({
    setView: true,
    maxZoom: 17,
    enableHighAccuracy: true
  })
}

// Gestione della posizione individuata
function onLocationFound(event: L.LocationEvent) {
  if (!map) return

  if (userMarker) {
    userMarker.setLatLng(event.latlng)
  } else {
    userMarker = L.circleMarker(event.latlng, {
      radius: 9,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2672c9',
      fillOpacity: 1
    }).addTo(map)
  }

  userMarker.bindPopup('Ti trovi qui!').openPopup()
}

// Gestione degli errori di geolocalizzazione
function onLocationError() {
  alert('Impossibile recuperare la tua posizione.')
}

// Aggiornamento automatico dei marker
watch(
  [selectedCategory, searchQuery],
  () => {
    updateMarkers()
  }
)

// Inizializzazione della mappa
onMounted(() => {
  if (!mapContainer.value) return

  map = L.map(mapContainer.value).setView(
    cityCenter,
    initialZoom
  )

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  createMarkers()

  map.on('locationfound', onLocationFound)
  map.on('locationerror', onLocationError)

  setTimeout(() => {
    map?.invalidateSize()
  }, 100)
})

// Pulizia della mappa
onBeforeUnmount(() => {
  map?.remove()
  map = null
  markers.clear()
  userMarker = null
})
</script>

<template>
  <div class="map-wrapper">

    <!-- Mappa Leaflet -->
    <div
      ref="mapContainer"
      class="city-map"
    ></div>

    <!-- Overlay della sidebar -->
    <div
      v-if="isSidebarOpen"
      class="sidebar-overlay"
      @click="toggleSidebar"
    ></div>

    <!-- Header della mappa -->
    <div class="map-header">

      <div class="map-brand">
        <i class="bi bi-geo-alt-fill"></i>

        <span>Battipaglia</span>

        <!-- Pulsante informazioni sempre visibile -->
        <button
          class="banner-open"
          @click="toggleBanner"
          :aria-expanded="isBannerOpen"
          aria-label="Apri o chiudi le informazioni"
          title="Mostra o nascondi informazioni"
        >
          <i class="bi bi-info-circle-fill"></i>
          <span>Informazioni</span>
        </button>
      </div>

      <!-- Pulsante reset -->
      <button
        class="reset-button"
        @click="resetMap"
        title="Torna alla visualizzazione iniziale"
      >
        <i class="bi bi-arrow-counterclockwise"></i>
        <span>Reset mappa</span>
      </button>

    </div>

    <!-- Banner informativo -->
    <div class="info-banner-wrapper">

      <Transition name="banner">
        <div
          v-if="isBannerOpen"
          class="info-banner"
        >

          <div class="banner-icon">
            <i class="bi bi-info-circle-fill"></i>
          </div>

          <div class="banner-content">

            <strong>
              Benvenuto nella mappa degli enti benefici!
            </strong>

            <p>
              Hai un'associazione o un ente benefico? Entra nella MAP-Pina!<br>
              L'inserimento è 100% GRATUITO e aperto a tutte le realtà solidali del territorio. Se vuoi comparire sulla mappa e far sapere ai cittadini come darvi una mano tutto l'anno, scrivici a <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=gdi.battipaglia@gmail.com&su=Inserimento%20MAP-Pina"
                target="_blank"
                rel="noopener noreferrer"
              >
                gdi.battipaglia@gmail.com
              </a> (con oggetto: Inserimento MAP-Pina) inviandoci:<br>
              * Chi siete: nome della realtà e 3–4 righe su cosa fate e di chi vi occupate.<br>
              * Dove siete: indirizzo della sede (per inserire il punto sulla mappa) ed eventuali giorni/orari di apertura.<br>
              * Come aiutarvi concretamente: di cosa avete bisogno (ore di volontariato, beni specifici come cibo o materiali, donazioni economiche con eventuale link/IBAN ufficiale).<br>
              <br>
              Se la nostra MAP-Pina ti è piaciuta puoi trovare <a href="https://www.instagram.com/generazioni_di_idee?hvrq=MXR2MW9tbW4xNDVsMA%3D%3D&utm_source=qr" target="_blank">QUI</a> tutte le nostre avventure.
            </p>

          </div>

          <!-- Chiusura del banner -->
          <button
            class="banner-close"
            @click="toggleBanner"
            aria-label="Chiudi il banner"
            title="Chiudi messaggio"
          >
            <i class="bi bi-x-lg"></i>
          </button>

        </div>
      </Transition>

    </div>

    <!-- Pulsante apertura sidebar -->
    <button
      class="sidebar-toggle"
      @click="toggleSidebar"
      :aria-expanded="isSidebarOpen"
      aria-label="Apri o chiudi il menu"
    >
      <i
        class="bi"
        :class="isSidebarOpen ? 'bi-x-lg' : 'bi-list'"
      ></i>
    </button>

    <!-- Sidebar -->
    <aside
      class="map-sidebar"
      :class="{ 'is-open': isSidebarOpen }"
    >

      <!-- Intestazione sidebar -->
      <div class="sidebar-header">

        <div>
          <span class="sidebar-eyebrow">
            TERRITORIO E SOLIDARIETÀ
          </span>

          <h2>Esplora gli enti</h2>

          <p>
            Scopri le realtà del territorio di Battipaglia.
          </p>
        </div>

      </div>

      <!-- Ricerca -->
      <div class="search-box">

        <i class="bi bi-search"></i>

        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cerca un ente..."
          aria-label="Cerca un ente"
        />

        <button
          v-if="searchQuery"
          @click="searchQuery = ''"
          aria-label="Cancella ricerca"
        >
          <i class="bi bi-x-circle-fill"></i>
        </button>

      </div>

      <!-- Categorie -->
      <div class="categories">

        <div class="categories-heading">
          <h3>Categorie</h3>
          <span>{{ categories.length - 1 }}</span>
        </div>

        <div class="category-list">

          <button
            v-for="category in categories"
            :key="category"
            class="category-button"
            :class="{
              active: selectedCategory === category
            }"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>

        </div>

      </div>

      <!-- Lista degli enti -->
      <div class="places-section">

        <div class="places-heading">
          <h3>Enti presenti</h3>

          <span class="places-count">
            {{ filteredPoints.length }}
          </span>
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
              <strong>{{ point.name }}</strong>
              <span>{{ point.category }}</span>
            </div>

            <i class="bi bi-chevron-right place-arrow"></i>

          </button>

          <!-- Nessun risultato -->
          <div
            v-if="filteredPoints.length === 0"
            class="empty-message"
          >
            <i class="bi bi-search"></i>

            <strong>Nessun ente trovato</strong>

            <span>
              Prova a modificare la ricerca o il filtro.
            </span>
          </div>

        </div>

      </div>

      <!-- Footer sidebar -->
      <div class="sidebar-footer">
        <i class="bi bi-info-circle"></i>

        <span>
          Seleziona un ente per visualizzarlo sulla mappa.
        </span>
      </div>

    </aside>

    <!-- Pulsante geolocalizzazione -->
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