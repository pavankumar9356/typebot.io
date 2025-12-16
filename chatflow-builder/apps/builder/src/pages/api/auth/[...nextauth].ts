import NextAuth from "next-auth"
import { authOptions } from "../../../features/auth/lib/nextAuth"

export default NextAuth(authOptions)