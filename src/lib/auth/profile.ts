
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database.types'
import type { ProfileResult } from './types'

export async function getUserProfile(
  supabase: SupabaseClient<Database>,
  userId: string
): Promise<ProfileResult> {

  const { data, error } = await supabase
    .from('perfiles')
    .select('id, cliente_id, nombre, rol, activo')
    .eq('id', userId)
    .maybeSingle()

  if (error) {
    return {
      success: false,
      error: 'No se pudo verificar el perfil del usuario.',
    }
  }

  if (!data || !data.activo) {
    return {
      success: false,
      error: 'Tu cuenta no está habilitada. Contacta al administrador.',
    }
  }

  if (
    data.rol !== 'administrador' &&
    data.rol !== 'cliente'
  ) {
    return {
      success: false,
      error: 'El usuario no tiene un rol válido.',
    }
  }

  if (
    data.rol === 'cliente' &&
    !data.cliente_id
  ) {
    return {
      success: false,
      error: 'La cuenta no tiene un cliente asociado.',
    }
  }

  if (
    data.rol === 'administrador' &&
    data.cliente_id !== null
  ) {
    return {
      success: false,
      error: 'La configuración del perfil no es válida.',
    }
  }

  return {
    success: true,
    profile: {
      id: data.id,
      cliente_id: data.cliente_id,
      nombre: data.nombre,
      rol: data.rol,
      activo: data.activo,
    },
  }
}
