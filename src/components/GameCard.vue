<template>
  <div class="col-md-4 mb-3">
    <div class="card h-100">
      <img v-if="game.image" :src="game.image" class="card-img-top" :alt="game.title" />
      <div class="card-body">
        <h5 class="card-title">{{ game.title }}</h5>
        <p class="card-text small">{{ game.genre || 'Genre unknown' }}</p>
        <div>
          <span class="badge bg-success me-1" v-if="game.favorite">Favorite</span>
          <span class="badge bg-secondary" v-else>Not favorite</span>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-between">
        <div>
          <button class="btn btn-sm btn-outline-primary me-1" @click="$emit('edit', game)">Edit</button>
          <button class="btn btn-sm btn-danger" @click="$emit('delete', game.id)">Delete</button>
        </div>
        <div>
          <button class="btn btn-sm btn-outline-success" @click="$emit('toggle-fav', game.id)">Favorite</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ game: Object })
</script>
