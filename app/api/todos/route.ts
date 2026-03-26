import { prisma } from '@/lib/prisma'

export async function GET() {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return Response.json(todos)
}

export async function POST(request: Request) {
  const body = await request.json()
  const title = String(body?.title ?? '').trim()

  if (!title) {
    return Response.json(
      { error: 'Le titre est requis.' },
      { status: 400 }
    )
  }

  const todo = await prisma.todo.create({
    data: { title },
  })

  return Response.json(todo, { status: 201 })
}