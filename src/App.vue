
<script lang="ts" setup>
import CityMap from './components/CityMap.vue'
</script>

<template>
  <div class="page-layout">
    <header class="bg-dark text-white py-3 text-center">
      <div class="container">
        <h1 class="mb-0">Map-Pina degli Enti Benefinici </h1>
      </div>
    </header>

    <main class="map-main">
      <CityMap />
    </main>

    <footer class="bg-dark text-white text-center py-3">
      <p class="mb-0">&copy; 2026 - Generazioni di Idee</p>
    </footer>
  </div>
</template>
