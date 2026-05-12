export type PlayerPosition = 'Forward' | 'Midfielder' | 'Defender' | 'Goalkeeper'

export interface Player {
  id: string
  name: string
  position: PlayerPosition
  matches_played: number
  goals_scored: number
  goals_conceded: number
  clean_sheets: number
  created_at: string
  updated_at: string
}

// Goalkeeper is the same as Player with position 'Goalkeeper'
export type Goalkeeper = Player

export interface PlayerFormData {
  name: string
  position: PlayerPosition
  matches_played: number
  goals_scored: number
  goals_conceded: number
  clean_sheets: number
}

export type GoalkeeperFormData = PlayerFormData

export const POSITIONS: PlayerPosition[] = ['Forward', 'Midfielder', 'Defender', 'Goalkeeper']
export const OUTFIELD_POSITIONS: PlayerPosition[] = ['Forward', 'Midfielder', 'Defender']

export const isGoalkeeper = (position: PlayerPosition) => position === 'Goalkeeper'
