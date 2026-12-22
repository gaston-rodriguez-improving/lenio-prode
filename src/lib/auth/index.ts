import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@auth/prisma-adapter'
import { prisma } from '@/lib/prisma'
import { authConfig } from './auth.config'

const devProvider =
  process.env.NODE_ENV === 'development'
    ? [
        Credentials({
          id: 'dev',
          name: 'Dev',
          credentials: { email: {} },
          async authorize(credentials) {
            if (!credentials?.email) return null
            const email = credentials.email as string
            const user = await prisma.user.upsert({
              where: { email },
              create: { email, name: email.split('@')[0] },
              update: {},
            })
            if (user.blocked) return null
            return { id: user.id, name: user.name, email: user.email, image: user.image }
          },
        }),
      ]
    : []

const nextAuth = NextAuth({
  ...authConfig,
  providers: [...(authConfig.providers as any[]), ...devProvider],
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'database' },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false
      const dbUser = await prisma.user.findUnique({ where: { email: user.email } })
      if (dbUser?.blocked) return '/blocked'
      return true
    },
    async session({ session, user }) {
      if (session.user && user?.id) {
        session.user.id = user.id
      }
      return session
    },
  },
})

export const { signIn, signOut } = nextAuth

// Demo mode: with DEMO_AUTH_BYPASS=true (development only) every request is signed in as a fixed
// demo user, so screens can be opened and captured without the login page. Off unless set.
const demoBypass = process.env.NODE_ENV !== 'production' && process.env.DEMO_AUTH_BYPASS === 'true'
const demoEmail = process.env.DEMO_USER_EMAIL || 'demo@example.com'

let demoUser: Promise<{ id: string; name: string | null; email: string | null; image: string | null }> | undefined
const demoSession = async () => {
  demoUser ??= prisma.user.upsert({
    where: { email: demoEmail },
    create: { email: demoEmail, name: 'Demo user' },
    update: {},
  }).catch(error => { demoUser = undefined; throw error })
  const user = await demoUser
  return {
    user: { id: user.id, name: user.name, email: user.email, image: user.image },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  }
}

export const auth = (demoBypass
  ? (async (...args: unknown[]) => (args.length ? (nextAuth.auth as any)(...args) : demoSession()))
  : nextAuth.auth) as typeof nextAuth.auth

// The browser asks /api/auth/session whether it is signed in; answer with the demo session too.
export const handlers = demoBypass
  ? {
      ...nextAuth.handlers,
      GET: async (request: Request) =>
        new URL(request.url).pathname.endsWith('/api/auth/session')
          ? Response.json(await demoSession())
          : (nextAuth.handlers.GET as any)(request),
    }
  : nextAuth.handlers

export { withAuth } from './withAuth'
export type { AuthContext } from './withAuth'
export * from './passwords'
