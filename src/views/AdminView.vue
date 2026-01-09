<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables'

const router = useRouter()
const { user, logout } = useAuth()

async function handleLogout() {
  await logout()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-4">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-lg shadow p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">
          Admin Dashboard
        </h1>

        <div class="text-gray-600 mb-6">
          <p>Logged in as: <span class="font-medium text-gray-900">{{ user?.email }}</span></p>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap gap-3 mb-6">
          <router-link
            to="/admin/add-player"
            class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Player
          </router-link>
        </div>

        <button
          @click="handleLogout"
          class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Log Out
        </button>
      </div>
    </div>
  </div>
</template>
