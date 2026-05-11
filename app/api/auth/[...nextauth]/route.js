import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

export const authOptions = {
  session: { strategy: 'jwt' },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        await connectDB()
        const user = await User.findOne({ email: credentials.email.toLowerCase() })
        if (!user) return null
        if (!user.password) return null // Google-only account
        if (user.status === 'banned') throw new Error('Account is banned')

        const valid = await bcrypt.compare(credentials.password, user.password)
        if (!valid) return null

        return {
          id:            user._id.toString(),
          name:          user.name,
          email:         user.email,
          image:         user.avatar || null,
          role:          user.role,
          status:        user.status,
          emailVerified: user.emailVerified,
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        await connectDB()
        let dbUser = await User.findOne({ email: user.email.toLowerCase() })
        if (!dbUser) {
          dbUser = await User.create({
            name:          user.name,
            email:         user.email.toLowerCase(),
            avatar:        user.image || '',
            googleId:      account.providerAccountId,
            emailVerified: true,
            role:          'customer',
            status:        'active',
          })
        } else {
          // Update googleId and avatar if missing
          if (!dbUser.googleId) {
            dbUser.googleId = account.providerAccountId
            dbUser.emailVerified = true
            if (!dbUser.avatar && user.image) dbUser.avatar = user.image
            await dbUser.save()
          }
        }
        if (dbUser.status === 'banned') return false
        // Attach db fields to user object for jwt callback
        user.id     = dbUser._id.toString()
        user.role   = dbUser.role
        user.status = dbUser.status
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.id     = user.id
        token.role   = user.role || 'customer'
        token.status = user.status || 'active'
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id     = token.id
        session.user.role   = token.role
        session.user.status = token.status
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
    error:  '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
