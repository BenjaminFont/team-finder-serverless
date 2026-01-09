<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PlayerForm from '@/components/PlayerForm.vue'
import { usePlayers } from '@/composables/usePlayers'
import type { NewPlayer } from '@/types/player'

const router = useRouter()
const { addPlayer, error } = usePlayers()

const loading = ref(false)

async function handleSubmit(data: Omit<NewPlayer, 'imageUrl'>) {
  loading.value = true
  error.value = null

  try {
    await addPlayer(data as NewPlayer)
    router.push('/admin')
  } catch {
    // Error is already set in usePlayers composable
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-4">
    <div class="max-w-2xl mx-auto">
      <!-- Back Link -->
      <router-link
        to="/admin"
        class="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
      >
        <svg
          class="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Admin
      </router-link>

      <!-- Card Container -->
      <div class="bg-white rounded-lg shadow p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">Add Player</h1>

        <!-- Error Message -->
        <div
          v-if="error"
          class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md"
        >
          <p class="text-sm text-red-600">{{ error.message }}</p>
        </div>

        <!-- Player Form -->
        <PlayerForm :loading="loading" @submit="handleSubmit" />
      </div>
    </div>
  </div>
</template>
