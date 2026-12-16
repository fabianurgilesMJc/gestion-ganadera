
'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/types/database.types'

type Animal = Pick<
  Database['public']['Tables']['animales']['Row'],
  'id' | 'codigo' | 'nombre' | 'raza' | 'sexo'
>

export default function PruebaConexion() {
  const [supabase] = useState(() => createClient())

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [animales, setAnimales] = useState<Animal[]>([])
  const [usuario, setUsuario] = useState('')
  const [cargando, setCargando] = useState(false)

  async function probarConexion() {
    setCargando(true)
    setMensaje('')
    setAnimales([])
    setUsuario('')

    try {
      // Cerrar cualquier sesion anterior
      const { error: errorSalida } =
        await supabase.auth.signOut({ scope: 'local' })

      if (errorSalida) throw errorSalida

      // Iniciar sesion
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        })

      if (authError) throw authError

      setUsuario(authData.user.email ?? '')
      setPassword('')

      // Consultar animales autorizados
      const { data, error } = await supabase
        .from('animales')
        .select('id, codigo, nombre, raza, sexo')
        .order('codigo')

      if (error) throw error

      setAnimales(data ?? [])
      setMensaje('Conexion y consulta exitosas')

    } catch (error) {
      setMensaje(
        error instanceof Error
          ? error.message
          : 'Error al conectar con Supabase'
      )
    } finally {
      setCargando(false)
    }
  }

  async function cerrarSesion() {
    const { error } = await supabase.auth.signOut({
      scope: 'local',
    })

    if (error) {
      setMensaje(error.message)
      return
    }

    setUsuario('')
    setAnimales([])
    setPassword('')
    setMensaje('Sesion cerrada correctamente')
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">

        <h1 className="mb-2 text-2xl font-bold">
          Prueba de conexion con Supabase
        </h1>

        <p className="mb-6 text-slate-500">
          Sistema de Gestion Ganadera
        </p>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            probarConexion()
          }}
        >
          <input
            type="email"
            placeholder="Correo electronico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            type="password"
            placeholder="Contrasena"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border p-3"
            required
          />

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-green-700 p-3 text-white disabled:opacity-50"
          >
            {cargando ? 'Conectando...' : 'Probar conexion'}
          </button>
        </form>

        {mensaje && (
          <p className="mt-4 rounded-lg bg-slate-100 p-3">
            {mensaje}
          </p>
        )}

        {usuario && (
          <section className="mt-6">
            <p>
              Usuario conectado: <strong>{usuario}</strong>
            </p>

            <p className="mt-2 text-xl font-semibold">
              Animales encontrados: {animales.length}
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3">Codigo</th>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">Raza</th>
                    <th className="p-3">Sexo</th>
                  </tr>
                </thead>

                <tbody>
                  {animales.map((animal) => (
                    <tr key={animal.id} className="border-b">
                      <td className="p-3">{animal.codigo}</td>
                      <td className="p-3">{animal.nombre}</td>
                      <td className="p-3">{animal.raza}</td>
                      <td className="p-3">{animal.sexo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              onClick={cerrarSesion}
              disabled={cargando}
              className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-50"
            >
              Cerrar sesion
            </button>
          </section>
        )}
      </div>
    </main>
  )
}
