
<script lang="ts" setup>
import CityMap from './components/CityMap.vue'
</script>

<template>
  <div class="page-layout">

    <!-- Header -->
    <header class="bg-dark text-white py-3 text-center">
      <div class="container">
        <h1 class="mb-0">Enti benefici a Battipaglia</h1>
      </div>
    </header>

    <!-- Mappa -->
    <main class="map-main">
      <CityMap />
    </main>

    <!-- Footer -->
    <footer class="bg-dark text-white text-center py-3">
      <p class="mb-0">
        &copy; 2026 - GDI
      </p>
    </footer>

  </div>
</template>
