import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { loginAction, registerAction } from './actions'

type LoginPageProps = {
  searchParams: Promise<{
    error?: string
  }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth()

  if (session?.user?.id) {
    redirect('/')
  }

  const { error } = await searchParams

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center p-6">
      <div className="grid w-full gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold">Connexion</h1>
          <p className="mt-3 text-sm text-black/70">
            Connecte-toi pour n&apos;afficher et modifier que tes propres todos.
          </p>

          {error ? (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <form action={loginAction} className="mt-6 space-y-4">
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border px-3 py-2"
            />
            <input
              required
              name="password"
              type="password"
              minLength={8}
              placeholder="Mot de passe"
              className="w-full rounded-lg border px-3 py-2"
            />
            <button className="w-full rounded-lg bg-black px-4 py-2 text-white">
              Se connecter
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-black/10 bg-slate-50 p-8 shadow-sm">
          <h2 className="text-3xl font-bold">Créer un compte</h2>
          <p className="mt-3 text-sm text-black/70">
            L&apos;inscription stocke un hash du mot de passe puis ouvre une session.
          </p>

          <form action={registerAction} className="mt-6 space-y-4">
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border px-3 py-2"
            />
            <input
              required
              name="password"
              type="password"
              minLength={8}
              placeholder="Mot de passe (8 caracteres minimum)"
              className="w-full rounded-lg border px-3 py-2"
            />
            <button className="w-full rounded-lg border border-black bg-white px-4 py-2">
              Créer mon compte
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
