import { prisma } from '@/lib/prisma'
import { getSessionUserId } from '@/lib/session'

type Context = {
  params: Promise<{ id: string }>
}

export async function DELETE(_: Request, context: Context) {
  const userId = await getSessionUserId()

  if (!userId) {
    return Response.json({ error: 'Non autorisé.' }, { status: 401 })
  }

  const { id } = await context.params
  const todoId = Number(id)

  if (Number.isNaN(todoId)) {
    return Response.json({ error: 'ID invalide.' }, { status: 400 })
  }

  await prisma.todo.deleteMany({
    where: {
      id: todoId,
      userId,
    },
  })

  return new Response(null, { status: 204 })
}
