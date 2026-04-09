
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { createPost } from './api/todos/route'
import FormList from './components/Form'
import { getSessionUserId } from '@/lib/session'
import { signOut } from '@/auth'

async function deleteTodo(formData: FormData) {
  'use server'

  const userId = await getSessionUserId()
  if (!userId) {
    redirect('/login')
  }

  const id = Number(formData.get('id'))
  if (Number.isNaN(id)) return

  await prisma.todo.deleteMany({
    where: {
      id,
      userId,
    },
  })

  revalidatePath('/')
}

export default async function Home() {
  const userId = await getSessionUserId()

  if (!userId) {
    redirect('/login')
  }

  const todos = await prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  })

  async function logout() {
    'use server'

    await signOut({
      redirectTo: '/login',
    })
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">To Do List</h1>

        <form action={logout}>
          <button className="rounded border px-3 py-2">Se déconnecter</button>
        </form>
      </div>

      <FormList createPost={createPost} />

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between rounded border p-3"
          >
            <span>{todo.id} - {todo.title}</span>

            <form action={deleteTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <button className="rounded border px-3 py-1">Supprimer</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
