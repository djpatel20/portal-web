// /* eslint-disable no-console */
// import NextAuth from 'next-auth/next'
// import { getServerSession, NextAuthOptions } from 'next-auth'
// import CredentialsProvider from 'next-auth/providers/credentials'
// import { AxiosResponse } from 'axios'
// import { encode, decode } from 'next-auth/jwt'

// import { User } from 'src/types/next-auth'
// import api from 'src/util/api'

// export const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       id: 'sigma_login',
//       name: 'Sigma solve',
//       type: 'credentials',
//       credentials: {
//         username: {
//           label: 'username',
//           type: 'text',
//         },
//         password: { label: 'Password', type: 'password' },
//       },
//       authorize: async (
//         credentials: Record<'username' | 'password', string> | undefined
//       ) => {
//         if (!credentials) {
//           throw new Error('Credentials missing')
//         }
//         try {
//           const user: AxiosResponse = await api.post('/api/login', credentials)
//           if (user?.data) {
//             return user.data
//           } else {
//             return null
//           }
//         } catch (error) {
//           throw new Error('Please enter valid credentials')
//         }
//       },
//     }),
//     CredentialsProvider({
//       id: 'candidate_login',
//       name: 'Candidate Login',
//       type: 'credentials',
//       credentials: {
//         email: {
//           label: 'email',
//           type: 'email',
//         },
//         token: { label: 'token', type: 'text' },
//       },
//       authorize: async (
//         credentials: Record<'email' | 'token', string> | undefined
//       ) => {
//         if (!credentials) {
//           throw new Error('Credentials missing')
//         }
//         try {
//           const user: AxiosResponse = await api.post(
//             '/api/candidatelogin',
//             credentials
//           )
//           if (user?.data) {
//             return user.data
//           } else {
//             return null
//           }
//           // eslint-disable-next-line @typescript-eslint/no-explicit-any
//         } catch (error: any) {
//           throw new Error(error?.response?.data?.message)
//         }
//       },
//     }),
//   ],
//   secret: process.env.NEXT_PUBLIC_NEXTAUTH_SECRET,
//   session: {
//     strategy: 'jwt',
//     maxAge: 30 * 24 * 60 * 2, // one day
//     updateAge: 24 * 60 * 60, // 24 hours
//   },
//   jwt: {
//     secret: process.env.NEXT_PUBLIC_NEXTAUTH_SECRET,
//     encode,
//     decode,
//   },
//   callbacks: {
//     async session({ session, token }) {
//       const userToken = token as unknown as { user: User }
//       session.user = userToken.user
//       session.access_token = userToken.user.token ?? ''
//       return session
//     },
//     async jwt(props) {
//       const { token, account, user } = props
//       if (account) {
//         token.accessToken = account.access_token
//         token.user = user
//       }
//       return token
//     },
//   },
//   logger: {
//     error(code, metadata) {
//       console.error(code, metadata)
//     },
//     warn(code) {
//       console.warn(code)
//     },
//     debug(code, metadata) {
//       console.debug(code, metadata)
//     },
//   },
//   events: {},
//   debug: false,
// }
// export default NextAuth(authOptions)
// // export const getServerAuthSession = () => getServerSession(authOptions)

import { type NextApiRequest, type NextApiResponse } from 'next'
import { type AuthOptions } from 'next-auth'
import NextAuth from 'next-auth/next'
import { authOptions } from 'src/util/auth'

const handler = NextAuth(authOptions) as (
  req: NextApiRequest,
  res: NextApiResponse,
  authOptions: AuthOptions
) => Promise<void> | undefined

export { handler as GET, handler as POST }
export default handler
