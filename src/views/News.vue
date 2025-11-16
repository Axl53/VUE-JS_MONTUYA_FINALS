<template>
  <div>
    <h2>Gaming News</h2>
    <p class="text-muted">Demo fetch of games/news — network required.</p>

    <div class="mb-3">
      <button class="btn btn-outline-primary me-2" @click="loadNews">Load News</button>
      <button class="btn btn-outline-secondary" @click="clear">Clear</button>
    </div>

    <div v-if="loading">Loading...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="row">
      <div v-for="item in news" :key="item.id || item.title" class="col-md-6 mb-3">
        <div class="card h-100">
          <img v-if="item.thumbnail" :src="item.thumbnail" class="card-img-top" />
          <div class="card-body">
            <h5 class="card-title">{{ item.title }}</h5>
            <p class="card-text small text-truncate">{{ item.short_description || item.summary || '' }}</p>
            <a v-if="item.url" :href="item.url" target="_blank" class="stretched-link"></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'NewsView' })
import { ref } from 'vue'

const news = ref([])
const loading = ref(false)
const error = ref(null)

const MMOBOMB = 'https://www.mmobomb.com/api1/games'
const PLACEHOLDER = 'https://jsonplaceholder.typicode.com/posts?_limit=6'

async function loadNews() {
  loading.value = true
  error.value = null
  news.value = []
  try {
    const res = await fetch(MMOBOMB)
    if (!res.ok) throw new Error('Primary API failed, trying fallback')
    const data = await res.json()
    news.value = data.slice(0, 6).map(g => ({
      title: g.title,
      thumbnail: g.thumbnail,
      url: g.profile_url,
      short_description: g.short_description
    }))
  } catch {
    try {
      const r2 = await fetch(PLACEHOLDER)
      const d2 = await r2.json()
      news.value = d2.map(p => ({ title: p.title, short_description: p.body }))
    } catch {
      error.value = 'Failed to load news.'
    }
  } finally {
    loading.value = false
  }
}

function clear() {
  news.value = []
  error.value = null
}
</script>
