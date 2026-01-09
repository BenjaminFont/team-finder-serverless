import { computed, ref } from 'vue'
import { useCollection } from 'vuefire'
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Player, NewPlayer, PlayerSkills } from '@/types/player'
import { calculateOverallRating, SKILL_NAMES } from '@/types/player'

/**
 * Firestore collection reference for players
 */
const playersCollection = collection(db, 'players')

/**
 * Validates that all skills are within the valid range (1-100).
 * @param skills - The player skills to validate
 * @throws Error if any skill is outside the valid range
 */
function validateSkills(skills: PlayerSkills): void {
  for (const skillName of SKILL_NAMES) {
    const value = skills[skillName]
    if (value < 1 || value > 100) {
      throw new Error(`Skill "${skillName}" must be between 1 and 100, got ${value}`)
    }
  }
}

/**
 * Composable for managing player data with VueFire reactive bindings.
 * Provides reactive player list and CRUD operations.
 */
export function usePlayers() {
  // Error state for CRUD operations
  const error = ref<Error | null>(null)

  // Reactive collection query ordered by name
  const playersQuery = query(playersCollection, orderBy('name'))
  const { data: players, pending: loading } = useCollection<Player>(playersQuery)

  /**
   * Adds a new player to Firestore.
   * @param data - The player data (without id, timestamps, or overallRating)
   * @returns The new document ID
   */
  async function addPlayer(data: NewPlayer): Promise<string> {
    error.value = null
    try {
      // Validate skills are within range
      validateSkills(data.skills)

      // Calculate overall rating from skills
      const overallRating = calculateOverallRating(data.skills)

      // Create document with calculated fields and timestamps
      const docRef = await addDoc(playersCollection, {
        ...data,
        overallRating,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })

      return docRef.id
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e))
      error.value = err
      console.error('Error adding player:', err)
      throw err
    }
  }

  /**
   * Updates an existing player in Firestore.
   * @param id - The document ID of the player to update
   * @param data - Partial player data to update
   */
  async function updatePlayer(id: string, data: Partial<NewPlayer>): Promise<void> {
    error.value = null
    try {
      const docRef = doc(playersCollection, id)
      const updateData: Record<string, unknown> = {
        ...data,
        updatedAt: serverTimestamp(),
      }

      // If skills are being updated, recalculate overall rating
      if (data.skills) {
        validateSkills(data.skills)
        updateData.overallRating = calculateOverallRating(data.skills)
      }

      await updateDoc(docRef, updateData)
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e))
      error.value = err
      console.error('Error updating player:', err)
      throw err
    }
  }

  /**
   * Deletes a player from Firestore.
   * @param id - The document ID of the player to delete
   */
  async function deletePlayer(id: string): Promise<void> {
    error.value = null
    try {
      const docRef = doc(playersCollection, id)
      await deleteDoc(docRef)
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e))
      error.value = err
      console.error('Error deleting player:', err)
      throw err
    }
  }

  /**
   * Gets a player by ID from the reactive players array.
   * @param id - The document ID of the player to find
   * @returns Computed ref that resolves to the player or undefined
   */
  function getPlayerById(id: string) {
    return computed(() => players.value?.find((p) => p.id === id))
  }

  return {
    /** Reactive array of players from Firestore */
    players,
    /** Loading state while fetching initial data */
    loading,
    /** Error state for CRUD operations */
    error,
    /** Add a new player */
    addPlayer,
    /** Update an existing player */
    updatePlayer,
    /** Delete a player */
    deletePlayer,
    /** Get a player by ID (computed) */
    getPlayerById,
  }
}
