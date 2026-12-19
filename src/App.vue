
<script lang="ts" setup>
import CityMap from './components/CityMap.vue'
</script>

<template>
  <div class="page-layout">
    <header class="bg-custom-top text-white py-3 text-center">
      <div class="container">
        <h1 class="mb-0">MAP-Pina della Beneficenza</h1>
      </div>
    </header>

    <main class="map-main">
      <CityMap />
    </main>

    <footer class="bg-custom-bottom text-center py-3">
      <h4 class="mb-0">&copy; 2026 - Generazioni Di Idee</h4>
    </footer>
  </div>
</template>
