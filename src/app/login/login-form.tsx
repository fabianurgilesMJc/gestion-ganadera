
'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff, LogIn } from 'lucide-react'

import { createClient } from '@/lib/supabase/client'
import { getUserProfile } from '@/lib/auth/profile'
import { getAuthErrorMessage } from '@/lib/auth/errors'
import type { UserProfile } from '@/lib/auth/types'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert } from '@/components/ui/alert'
import { LogoutButton } from '@/components/auth/logout-button'

export function LoginForm() {
  const [supabase] = useState(() => createClient())

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [profile, setProfile] = useState<UserProfile | null>(null)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (loading) return

    setError('')
    setProfile(null)
    setLoading(true)

    let authenticated = false

    try {
      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

      if (authError) {
        setError(getAuthErrorMessage(authError))
        return
      }

      if (!data.user || !data.session) {
        setError('No se pudo establecer una sesión válida.')
        return
      }

      authenticated = true

      const result = await getUserProfile(
        supabase,
        data.user.id
      )

      if (!result.success) {
        const { error: signOutError } =
          await supabase.auth.signOut({ scope: 'local' })

        setError(
          signOutError
            ? 'Acceso denegado. No se pudo cerrar la sesión correctamente.'
            : result.error
        )

        setPassword('')
        setShowPassword(false)
        return
      }

      setProfile(result.profile)
      setPassword('')
      setShowPassword(false)

    } catch (caughtError) {
  if (authenticated) {
    try {
      const { error: signOutError } =
        await supabase.auth.signOut({ scope: 'local' })

      if (signOutError) {
        setError(
          'Acceso denegado. No se pudo cerrar la sesión correctamente.'
        )
        return
      }
    } catch {
      setError(
        'Acceso denegado. No se pudo cerrar la sesión correctamente.'
      )
      return
    }
  }

  setError(getAuthErrorMessage(caughtError))

} finally {
  setLoading(false)
}
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {error && (
        <Alert variant="danger" title="Error de acceso">
          {error}
        </Alert>
      )}

      
{profile && (
  <div className="space-y-4">

    <Alert variant="success" title="Acceso autorizado">
      <div className="space-y-1">
        <p>Bienvenido, {profile.nombre}.</p>

        <p>
          Rol: {
            profile.rol === 'administrador'
              ? 'Administrador'
              : 'Cliente'
          }
        </p>

        <p>Estado: Activo</p>
      </div>
    </Alert>

    <LogoutButton className="w-full" />

  </div>
)}


      <Input
        label="Correo electrónico"
        name="email"
        type="email"
        placeholder="usuario@correo.com"
        autoComplete="username"
        value={email}
        disabled={loading}
        onChange={(event) => {
          setEmail(event.target.value)
          setError('')
          setProfile(null)
        }}
        required
      />

      <div className="relative">

        <Input
          label="Contraseña"
          name="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Ingresa tu contraseña"
          autoComplete="current-password"
          value={password}
          disabled={loading}
          onChange={(event) => {
            setPassword(event.target.value)
            setError('')
            setProfile(null)
          }}
          className="pr-12"
          required
        />

        <button
          type="button"
          disabled={loading}
          onClick={() => setShowPassword(!showPassword)}
          aria-label={
            showPassword
              ? 'Ocultar contraseña'
              : 'Mostrar contraseña'
          }
          className="absolute right-1 top-7 flex h-11 w-11
            items-center justify-center rounded-md
            text-muted hover:text-foreground"
        >
          {showPassword ? (
            <EyeOff size={20} />
          ) : (
            <Eye size={20} />
          )}
        </button>

      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={loading}
      >
        {!loading && <LogIn size={20} />}

        {loading
          ? 'Verificando acceso...'
          : 'Iniciar sesión'}
      </Button>

    </form>
  )
}
