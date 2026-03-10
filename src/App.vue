<template>
  <div id="app">
    <!-- 🟢 Título del proyecto -->
    <header class="header">
      <h1>🌍 Explorador de Países</h1>
    </header>

    <main class="container">
      <!-- 🔎 Campo de búsqueda con v-model -->
      <div class="search-box">
        <input 
          type="text" 
          v-model="busqueda" 
          placeholder="Buscar país o región..." 
          class="search-input"
        >
      </div>

      <!-- ⏳ Indicador de carga con v-if -->
      <div v-if="cargando" class="loading">
        <p>⏳ Cargando países...</p>
      </div>

      <!-- ❌ Mensaje de error con v-if -->
      <div v-else-if="error" class="error">
        <p>❌ {{ error }}</p>
      </div>

      <!-- 📭 Mensaje sin resultados con v-if -->
      <div v-else-if="paisesFiltrados.length === 0" class="no-results">
        <p>😕 No se encontraron países con "{{ busqueda }}"</p>
      </div>

      <!-- 🌍 Lista de países con v-for -->
      <div v-else class="countries-grid">
        <div 
          v-for="pais in paisesFiltrados" 
          :key="pais.name.common" 
          class="country-card"
        >
          <img 
            :src="pais.flags.svg" 
            :alt="`Bandera de ${pais.name.common}`"
            class="flag"
          >
          <div class="country-info">
            <h3>{{ pais.name.common }}</h3>
            <p><strong>🏛️ Capital:</strong> {{ pais.capital?.[0] || 'N/A' }}</p>
            <p><strong>📍 Región:</strong> {{ pais.region }}</p>
            <p><strong>🗺️ Subregión:</strong> {{ pais.subregion || 'N/A' }}</p>
            <p><strong>👥 Población:</strong> {{ pais.population.toLocaleString() }}</p>
            
            <!-- Idiomas -->
            <p v-if="pais.languages">
              <strong>🗣️ Idiomas:</strong> 
              {{ Object.values(pais.languages).join(', ') }}
            </p>
            
            <!-- Monedas -->
            <p v-if="pais.currencies">
              <strong>💰 Monedas:</strong> 
              {{ Object.values(pais.currencies).map(c => c.name).join(', ') }}
            </p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// 📦 Variables reactivas con ref()
const paises = ref([])
const cargando = ref(true)
const error = ref(null)
const busqueda = ref('')

// 🔗 URL de la API con campos específicos
const API_URL = 'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,subregion,population,languages,currencies'

// 🔄 Función para consumir la API con fetch()
const obtenerPaises = async () => {
  try {
    cargando.value = true
    error.value = null
    
    const respuesta = await fetch(API_URL)
    
    if (!respuesta.ok) {
      throw new Error('No fue posible obtener los datos de la API')
    }
    
    const datos = await respuesta.json()
    paises.value = datos
    
  } catch (err) {
    error.value = err.message
    console.error('Error al fetchear países:', err)
    
  } finally {
    cargando.value = false
  }
}

// 🎯 Computar países filtrados con v-model
const paisesFiltrados = computed(() => {
  if (!busqueda.value.trim()) {
    return paises.value
  }
  
  const termino = busqueda.value.toLowerCase()
  
  return paises.value.filter(pais => 
    pais.name.common.toLowerCase().includes(termino) ||
    pais.region?.toLowerCase().includes(termino) ||
    pais.subregion?.toLowerCase().includes(termino)
  )
})

// 🚀 Ejecutar en onMounted()
onMounted(() => {
  obtenerPaises()
})
</script>

<style scoped>
/* 🎨 Estilos básicos */
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
}

.header {
  text-align: center;
  padding: 20px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  margin-bottom: 30px;
  color: white;
}

.header h1 {
  margin: 0;
  font-size: 2rem;
}

.search-box {
  margin-bottom: 30px;
  text-align: center;
}

.search-input {
  width: 100%;
  max-width: 500px;
  padding: 12px 20px;
  font-size: 1rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
}

.loading, .error, .no-results {
  text-align: center;
  padding: 40px;
  font-size: 1.2rem;
  color: #666;
}

.error {
  color: #dc3545;
  background: #ffe6e6;
  border-radius: 8px;
}

.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.country-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.country-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.flag {
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: #f0f0f0;
}

.country-info {
  padding: 16px;
}

.country-info h3 {
  margin: 0 0 12px 0;
  color: #333;
  font-size: 1.3rem;
}

.country-info p {
  margin: 6px 0;
  color: #555;
  font-size: 0.95rem;
}

.country-info strong {
  color: #333;
}
</style>