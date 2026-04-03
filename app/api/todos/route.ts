import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'



export async function GET() {
  const todos = await prisma.todo.findMany({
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

  const title = String(formData.get('title') ?? '').trim()

  if (!title) {
    throw new Error('Le titre est requis.')
  }

  await prisma.todo.create({
    data: {
      title,
    },
  })

  revalidatePath('/')

}