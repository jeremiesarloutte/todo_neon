import { auth } from '@/auth'

export async function getSessionUserId() {
  const session = await auth()
  const userId = Number(session?.user?.id)

  if (!Number.isInteger(userId)) {
    return null
  }

  return userId
}
