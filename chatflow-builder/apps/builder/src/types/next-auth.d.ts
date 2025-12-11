import { DefaultSession, DefaultUser } from "next-auth"
import { JWT, DefaultJWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      lastActivityAt?: Date
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    id: string
    lastActivityAt?: Date
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    lastActivityAt?: Date | string
  }
}