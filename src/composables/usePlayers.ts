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
import { calculateOverallRating } from '@/types/player'

/**
 * Firestore collection reference for players
 */
const playersCollection = collection(db, 'players')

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

  return {
    /** Reactive array of players from Firestore */
    players,
    /** Loading state while fetching initial data */
    loading,
    /** Error state for CRUD operations */
    error,
  }
}
