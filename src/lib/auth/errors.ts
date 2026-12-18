
import {
  isAuthError,
  isAuthRetryableFetchError,
} from '@supabase/supabase-js'

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials:
    'El correo electrónico o la contraseña son incorrectos.',

  user_not_found:
    'El correo electrónico o la contraseña son incorrectos.',

  email_not_confirmed:
    'No se pudo verificar tu cuenta. Contacta al administrador.',

  user_banned:
    'Tu cuenta no está habilitada. Contacta al administrador.',

  over_request_rate_limit:
    'Demasiados intentos. Espera unos minutos antes de intentarlo nuevamente.',

  session_expired:
    'Tu sesión ha expirado. Inicia sesión nuevamente.',

  session_not_found:
    'No se encontró una sesión válida. Inicia sesión nuevamente.',

  refresh_token_not_found:
    'Tu sesión ya no es válida. Inicia sesión nuevamente.',

  refresh_token_already_used:
    'Tu sesión ya no es válida. Inicia sesión nuevamente.',

  request_timeout:
    'La solicitud tardó demasiado. Inténtalo nuevamente.',
}

export function getAuthErrorMessage(error: unknown): string {
  if (isAuthRetryableFetchError(error)) {
    return 'No se pudo conectar con el servicio. Comprueba tu conexión a Internet e inténtalo nuevamente.'
  }

  if (isAuthError(error)) {
    if (
      error.code &&
      Object.prototype.hasOwnProperty.call(
        AUTH_ERROR_MESSAGES,
        error.code
      )
    ) {
      return AUTH_ERROR_MESSAGES[error.code]
    }

    if (error.status === 429) {
      return 'Demasiados intentos. Espera unos minutos antes de intentarlo nuevamente.'
    }

    if (error.status && error.status >= 500) {
      return 'El servicio no está disponible temporalmente. Inténtalo más tarde.'
    }
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.onLine === false
  ) {
    return 'No tienes conexión a Internet. Comprueba tu conexión e inténtalo nuevamente.'
  }

  return 'No se pudo completar la operación. Inténtalo nuevamente.'
}
