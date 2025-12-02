import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: { email: { label: 'Email', type: 'text' }, password: { label: 'Password', type: 'password' } },
      async authorize(credentials){
        // En este ejemplo simple comparamos con variables de entorno
        if(credentials.email === process.env.ADMIN_EMAIL && credentials.password === process.env.ADMIN_PASSWORD){
          return { id: 'admin', name: 'Admin', email: credentials.email }
        }
        return null
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: { signIn: '/admin' }
})
