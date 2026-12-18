
import type { Metadata } from 'next'

import {
  HeartPulse,
  ChartNoAxesCombined,
  ShieldCheck,
} from 'lucide-react'

import { Logo } from '@/components/brand/logo'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Iniciar sesión | Gestión Ganadera',
  description: 'Acceso al sistema de gestión ganadera.',
}

const features = [
  {
    icon: HeartPulse,
    title: 'Seguimiento de salud',
    description: 'Control de enfermedades y tratamientos.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Control productivo',
    description: 'Seguimiento de pesos y reproducción.',
  },
  {
    icon: ShieldCheck,
    title: 'Información protegida',
    description: 'Acceso individual para cada usuario.',
  },
]

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">

      {/* Panel de presentación */}

      <section className="relative hidden overflow-hidden
        bg-[#14532d] p-12 text-white lg:flex
        lg:flex-col lg:justify-between">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute
            -right-40 -top-40 h-96 w-96
            rounded-full bg-white/5"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute
            -bottom-48 -left-40 h-[500px] w-[500px]
            rounded-full bg-white/5"
        />

        <div className="relative flex items-center gap-3">
          <div className="rounded-xl bg-white p-2">
            <Logo size={40} showText={false} />
          </div>

          <span className="text-xl font-bold">
            Gestión Ganadera
          </span>
        </div>

        <div className="relative max-w-lg space-y-8">

          <div className="space-y-4">
            <h2 className="text-4xl font-bold
              leading-tight xl:text-5xl">
              Tu ganado, bajo control.
            </h2>

            <p className="text-lg leading-relaxed
              text-green-100">
              Administra la salud, reproducción y evolución
              de tus animales desde un solo lugar.
            </p>
          </div>

          <div className="space-y-5">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-4"
                >
                  <div className="rounded-xl bg-white/10 p-3">
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="font-semibold">
                      {feature.title}
                    </p>

                    <p className="text-sm text-green-100">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

        </div>

        <footer className="relative text-sm text-green-100">
          Sistema de Gestión Ganadera
        </footer>

      </section>

      {/* Panel de inicio de sesión */}

      <section className="relative flex min-h-dvh
        flex-col items-center justify-center
        px-6 pb-12 pt-24 sm:px-12">

        <div className="absolute right-6 top-6">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-8">

          <div className="space-y-5">

            <Logo size={56} />

            <div className="space-y-2">
              <h1 className="text-3xl font-bold
                tracking-tight text-foreground">
                Bienvenido
              </h1>

              <p className="text-muted">
                Ingresa tus credenciales para acceder
                al sistema.
              </p>
            </div>

          </div>

          <LoginForm />

          <div className="flex items-center justify-center
            gap-2 border-t border-border pt-6">

            <ShieldCheck
              size={18}
              className="shrink-0 text-success"
              aria-hidden="true"
            />

            <p className="text-center text-xs text-muted">
              Acceso exclusivo para usuarios autorizados.
            </p>

          </div>

        </div>

      </section>

    </main>
  )
}
