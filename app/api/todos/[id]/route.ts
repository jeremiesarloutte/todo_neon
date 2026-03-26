import { prisma } from '@/lib/prisma'

type Context = {
  params: Promise<{ id: string }>
}

export async function DELETE(_: Request, context: Context) {
  const { id } = await context.params
  const todoId = Number(id)

  if (Number.isNaN(todoId)) {
    return Response.json({ error: 'ID invalide.' }, { status: 400 })
  }

  await prisma.todo.delete({
    where: { id: todoId },
  })

  return new Response(null, { status: 204 })
}