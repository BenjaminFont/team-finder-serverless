import { Timestamp } from 'firebase/firestore'

/**
 * The six skill categories used to rate players.
 */
export type SkillName =
  | 'speed'
  | 'dribbling'
  | 'endurance'
  | 'shooting'
  | 'physicality'
  | 'passing'

/**
 * Array of all skill names for iteration.
 */
export const SKILL_NAMES: readonly SkillName[] = [
  'speed',
  'dribbling',
  'endurance',
  'shooting',
  'physicality',
  'passing',
] as const

/**
 * Player skills record mapping each skill to a rating (1-100).
 */
export interface PlayerSkills {
  speed: number
  dribbling: number
  endurance: number
  shooting: number
  physicality: number
  passing: number
}

/**
 * Full Player document as stored in Firestore.
 */
export interface Player {
  /** Firestore document ID */
  id: string
  /** Player's display name */
  name: string
  /** Overall rating calculated from skills (1-99) */
  overallRating: number
  /** Optional phone number (admin-only visibility) */
  phoneNumber?: string
  /** Optional profile image URL */
  imageUrl?: string
  /** Individual skill ratings */
  skills: PlayerSkills
  /** Timestamp when player was created */
  createdAt: Timestamp
  /** Timestamp when player was last updated */
  updatedAt: Timestamp
}

/**
 * Type for creating a new player - omits auto-generated fields.
 */
export type NewPlayer = Omit<Player, 'id' | 'createdAt' | 'updatedAt' | 'overallRating'>

/**
 * Calculates the overall rating from player skills.
 * Returns the average of all six skills, rounded to nearest integer, clamped between 1-99.
 *
 * @param skills - The player's skill ratings
 * @returns Overall rating (1-99)
 */
export function calculateOverallRating(skills: PlayerSkills): number {
  const total =
    skills.speed +
    skills.dribbling +
    skills.endurance +
    skills.shooting +
    skills.physicality +
    skills.passing

  const average = Math.round(total / SKILL_NAMES.length)

  // Clamp between 1 and 99
  return Math.max(1, Math.min(99, average))
}
