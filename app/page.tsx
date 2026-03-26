import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'

async function createTodo(formData: FormData) {
  'use server'

  const title = String(formData.get('title') ?? '').trim()
  if (!title) return

  await prisma.todo.create({
    data: { title },
  })

  revalidatePath('/')
}

async function deleteTodo(formData: FormData) {
  'use server'

  const id = Number(formData.get('id'))
  if (Number.isNaN(id)) return

  await prisma.todo.delete({
    where: { id },
  })

  revalidatePath('/')
}

export default async function Home() {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">To Do List</h1>

      <form action={createTodo} className="mb-8 flex gap-3">
        <input
          name="title"
          type="text"
          placeholder="Ajouter une tâche"
          className="flex-1 rounded border px-3 py-2"
        />
        <button className="rounded border px-4 py-2">Ajouter</button>
      </form>

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between rounded border p-3"
          >
            <span>{todo.title}</span>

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