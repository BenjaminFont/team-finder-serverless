import { computed, ref } from 'vue'
import { useCurrentUser } from 'vuefire'
import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'

/**
 * Composable for managing authentication state with VueFire.
 * Provides reactive auth state and login/logout methods.
 */
export function useAuth() {
  // Reactive user from VueFire - handles subscription and cleanup automatically
  const user = useCurrentUser()

  // Computed boolean for logged-in state
  const isLoggedIn = computed(() => user.value !== null)

  // Loading state during auth operations
  const isLoading = ref(false)

  // Error state for auth operations
  const error = ref<string | null>(null)

  /**
   * Log in with email and password.
   * @param email - User's email address
   * @param password - User's password
   */
  async function login(email: string, password: string): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (e) {
      // User-friendly error message
      error.value = 'Invalid email or password'
      console.error('Login error:', e)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Log out the current user.
   */
  async function logout(): Promise<void> {
    try {
      await signOut(auth)
    } catch (e) {
      console.error('Logout error:', e)
    }
  }

  return {
    /** Reactive user object from Firebase Auth (null when not logged in) */
    user,
    /** Computed boolean - true when user is logged in */
    isLoggedIn,
    /** Loading state during auth operations */
    isLoading,
    /** Error message for auth operations */
    error,
    /** Log in with email and password */
    login,
    /** Log out the current user */
    logout,
  }
}
