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

export interface PlayerFormData {
  name: string
  position: PlayerPosition
  matches_played: number
  goals_scored: number
  goals_conceded: number
  clean_sheets: number
}

export const POSITIONS: PlayerPosition[] = ['Forward', 'Midfielder', 'Defender', 'Goalkeeper']

export const isGoalkeeper = (position: PlayerPosition) => position === 'Goalkeeper'
