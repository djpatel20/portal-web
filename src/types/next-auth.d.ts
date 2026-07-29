// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth from 'next-auth'

// Define the type for your user object (this should match your User model or database schema)
interface User {
  getToken: string
  userId: number
  user_name: string
  email_address: string
  userType: number
  accessToken: string | null
  token: string | null
  data?: {
    email_address: string
    user_name: string
    user_type?: number
  }
}

// Extend the built-in types provided by NextAuth.js
declare module 'next-auth' {
  // Augment the built-in session with your custom user object
  interface Session {
    user: User
    access_token: string
  }
  interface JWT {
    user: User
  }

  // Augment the built-in token with any additional properties you have in your token
  interface Token {
    // Add properties specific to your token
    tokenProp: string
    // ... other properties ...
  }
}
