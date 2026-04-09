'use server'

import { redirect } from 'next/navigation'
import { isRedirectError } from 'next/dist/client/components/redirect-error'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/password'
import { signIn } from '@/auth'

function getCredentials(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    redirect('/login?error=Email%20et%20mot%20de%20passe%20requis')
  }

  if (password.length < 8) {
    redirect('/login?error=Mot%20de%20passe%20trop%20court')
  }

  return { email, password }
}

export async function loginAction(formData: FormData) {
  const { email, password } = getCredentials(formData)

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: '/',
    })
  } catch (error) {
    if (isRedirectError(error)) {
      throw error
    }

    redirect('/login?error=Identifiants%20invalides')
  }
}

export async function registerAction(formData: FormData) {
  const { email, password } = getCredentials(formData)

  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    redirect('/login?error=Un%20compte%20existe%20deja')
  }

  const hashedPassword = await hashPassword(password)

  await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  })

  await signIn('credentials', {
    email,
    password,
    redirectTo: '/',
  })
}
