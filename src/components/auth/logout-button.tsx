
'use client'

import { useState } from 'react'
import { LogOut } from 'lucide-react'

import { createClient } from '@/lib/supabase/client'
import { getAuthErrorMessage } from '@/lib/auth/errors'

import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'

type LogoutButtonProps = {
  className?: string
}

export function LogoutButton({
  className = '',
}: LogoutButtonProps) {
  const [supabase] = useState(() => createClient())

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogout() {
    if (loading) return

    setError('')
    setLoading(true)

    try {
      const { error: signOutError } =
        await supabase.auth.signOut({
          scope: 'local',
        })

      if (signOutError) {
        setError(getAuthErrorMessage(signOutError))
        return
      }

      window.location.replace('/login')

    } catch (caughtError) {
      setError(getAuthErrorMessage(caughtError))

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">

      {error && (
        <Alert variant="danger" title="Error al cerrar sesión">
          {error}
        </Alert>
      )}

      <Button
        type="button"
        variant="secondary"
        loading={loading}
        onClick={handleLogout}
        className={className}
      >
        {!loading && (
          <LogOut size={18} aria-hidden="true" />
        )}

        {loading
          ? 'Cerrando sesión...'
          : 'Cerrar sesión'}
      </Button>

    </div>
  )
}
