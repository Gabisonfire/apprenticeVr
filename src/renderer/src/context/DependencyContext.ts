import { createContext } from 'react'
import { DependencyStatus } from '@shared/types'

export interface DependencyContextType {
  isReady: boolean
  status: DependencyStatus | null
  error: string | null
  progress: { name: string; percentage: number } | null
  offlineMode?: boolean
}

export const DependencyContext = createContext<DependencyContextType | undefined>(undefined)
