import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getSessionUserId } from '@/lib/session'
import { redirect } from 'next/navigation'



export async function GET() {
  const userId = await getSessionUserId()

  if (!userId) {
    return Response.json({ error: 'Non autorisé.' }, { status: 401 })
  }

  const todos = await prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  })

  return Response.json(todos)
}




// POST fonctionnelle mais pas utilisée dans ce projet
// export async function POST(request: Request) {
//   const body = await request.json()
//   const title = String(body?.title ?? '').trim()

//   if (!title) {
//     return Response.json(
//       { error: 'Le titre est requis.' },
//       { status: 400 }
//     )
//   }

//   const todo = await prisma.todo.create({
//     data: { title },
//   })

//   return Response.json(todo, { status: 201 })
// }

export async function createPost(formData: FormData) {
  "use server"

  const userId = await getSessionUserId()

  if (!userId) {
    redirect('/login')
  }

  const title = String(formData.get('title') ?? '').trim()

  if (!title) {
    throw new Error('Le titre est requis.')
  }

  await prisma.todo.create({
    data: {
      title,
      userId,
    },
  })

  revalidatePath('/')

}
