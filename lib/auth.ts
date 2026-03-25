import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Google from "next-auth/providers/google"
import { prisma } from "@/lib/prisma"
import type { Session, User } from "next-auth"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),

  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
    
  ],

  session: {
    strategy: "database",
  },

  callbacks: {
  async session({ session, user }) {
    session.user.id = user.id as string
    session.user.walletAddress = (user as any).walletAddress ?? null
    return session
  },

  },

  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },

  trustHost: true,
})