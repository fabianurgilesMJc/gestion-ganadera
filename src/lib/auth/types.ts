
export type UserRole = 'administrador' | 'cliente'

export type UserProfile = {
  id: string
  cliente_id: string | null
  nombre: string
  rol: UserRole
  activo: boolean
}

export type ProfileResult =
  | {
      success: true
      profile: UserProfile
    }
  | {
      success: false
      error: string
    }
