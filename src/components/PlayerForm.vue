<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Player, PlayerSkills, NewPlayer } from '@/types/player'
import { calculateOverallRating, SKILL_NAMES } from '@/types/player'

interface Props {
  /** Initial player data for edit mode */
  initialData?: Player
  /** Loading state for submit button */
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialData: undefined,
  loading: false,
})

const emit = defineEmits<{
  submit: [data: Omit<NewPlayer, 'imageUrl'>]
}>()

// Form state
const name = ref(props.initialData?.name ?? '')
const phoneNumber = ref(props.initialData?.phoneNumber ?? '')
const skills = ref<PlayerSkills>({
  speed: props.initialData?.skills.speed ?? 50,
  dribbling: props.initialData?.skills.dribbling ?? 50,
  endurance: props.initialData?.skills.endurance ?? 50,
  shooting: props.initialData?.skills.shooting ?? 50,
  physicality: props.initialData?.skills.physicality ?? 50,
  passing: props.initialData?.skills.passing ?? 50,
})

// Watch for initialData changes (when editing different players)
watch(
  () => props.initialData,
  (newData) => {
    if (newData) {
      name.value = newData.name
      phoneNumber.value = newData.phoneNumber ?? ''
      skills.value = { ...newData.skills }
    }
  }
)

// Computed overall rating
const overallRating = computed(() => calculateOverallRating(skills.value))

// Skill display names (capitalize first letter)
const skillLabels: Record<keyof PlayerSkills, string> = {
  speed: 'Speed',
  dribbling: 'Dribbling',
  endurance: 'Endurance',
  shooting: 'Shooting',
  physicality: 'Physicality',
  passing: 'Passing',
}

// Form validation
const isValid = computed(() => name.value.trim().length > 0)

function handleSubmit() {
  if (!isValid.value) return

  const data: Omit<NewPlayer, 'imageUrl'> = {
    name: name.value.trim(),
    skills: { ...skills.value },
  }

  // Only include phone number if provided
  if (phoneNumber.value.trim()) {
    data.phoneNumber = phoneNumber.value.trim()
  }

  emit('submit', data)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Name Input -->
    <div>
      <label for="name" class="block text-sm font-medium text-gray-700">
        Name <span class="text-red-500">*</span>
      </label>
      <input
        id="name"
        v-model="name"
        type="text"
        required
        placeholder="Enter player name"
        class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <!-- Phone Number Input -->
    <div>
      <label for="phone" class="block text-sm font-medium text-gray-700">
        Phone Number <span class="text-gray-400">(optional)</span>
      </label>
      <input
        id="phone"
        v-model="phoneNumber"
        type="tel"
        placeholder="Enter phone number"
        class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <!-- Skills Section -->
    <div class="space-y-4">
      <h3 class="text-lg font-medium text-gray-900">Skills</h3>

      <!-- Skill Sliders -->
      <div
        v-for="skillName in SKILL_NAMES"
        :key="skillName"
        class="space-y-1"
      >
        <div class="flex justify-between items-center">
          <label :for="`skill-${skillName}`" class="text-sm font-medium text-gray-700">
            {{ skillLabels[skillName] }}
          </label>
          <span class="text-sm font-semibold text-blue-600 min-w-[3ch] text-right">
            {{ skills[skillName] }}
          </span>
        </div>
        <input
          :id="`skill-${skillName}`"
          v-model.number="skills[skillName]"
          type="range"
          min="1"
          max="100"
          class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
      </div>
    </div>

    <!-- Overall Rating Display -->
    <div class="bg-gray-100 rounded-lg p-4 text-center">
      <p class="text-sm text-gray-600 mb-1">Overall Rating</p>
      <p class="text-3xl font-bold text-blue-600">{{ overallRating }}</p>
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      :disabled="!isValid || loading"
      class="w-full px-4 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span v-if="loading">Saving...</span>
      <span v-else>{{ initialData ? 'Update Player' : 'Add Player' }}</span>
    </button>
  </form>
</template>
