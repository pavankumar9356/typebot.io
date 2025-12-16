import type { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import { createAuthPrismaAdapter } from '../helpers/createAuthPrismaAdapter';
import { datesAreOnSameDay } from "../helpers/datesAreOnSameDay";
import { env } from "@typebot-clone.io/env";
import prisma from "@typebot-clone.io/prisma"
import {providers} from "./providers"

export const SET_TYPEBOT_COOKIE_HEADER = "Set-Typebot-Cookie" as const;

// Debug environment variables
console.log("🌍 Auth Environment Check:");
console.log("- ENCRYPTION_SECRET exists:", !!env.ENCRYPTION_SECRET);
console.log("- NEXTAUTH_URL:", env.NEXTAUTH_URL);
console.log("- Providers count:", providers.length);

export const authOptions: NextAuthOptions = {
  adapter: createAuthPrismaAdapter(prisma),
  secret: env.ENCRYPTION_SECRET,
  providers,
  pages: {
    signIn: "/signin",
    newUser: env.NEXT_PUBLIC_ONBOARDING_TYPEBOT_ID ? "/onboarding" : undefined,
    error: "/signin"
  },
  debug: process.env.NODE_ENV === "development",
  logger: {
    error(code, metadata) {
      console.error("NextAuth Error:", code, metadata);
    },
    warn(code) {
      console.warn("NextAuth Warning:", code);
    },
    debug(code, metadata) {
      console.log("NextAuth Debug:", code, metadata);
    }
  },
  events: {
      session: async ({ session, token }) => {
        console.log("🎯 Session event - user:", session.user?.id, "lastActivity:", session.user?.lastActivityAt);
        if(session.user?.id && session.user.lastActivityAt && datesAreOnSameDay(session.user.lastActivityAt, new Date())){
          console.log("⏰ Updating user lastActivityAt for:", session.user.id);
          await prisma.user.updateMany({
            where: {id: session.user.id},
            data: {lastActivityAt: new Date()}
          })
        }
        // Note: req is not available in events, you'll need to handle cookies differently
      },

      signIn: async ({user, isNewUser, account}) => {
        console.log("🔐 SignIn event - user:", user.id, "isNewUser:", isNewUser, "account:", account?.provider);
        if(!user.id) return;

        if(isNewUser){
          console.log("✨ New user signed up:", user.email);
          return;
        }

        console.log("👤 Existing user signed in:", user.email);
        // await trackEvents([
        //   {
        //     name: "User logged in",
        //     userId: user.id
        //   }
        // ])
      }
  },
  callbacks: {
    session: async ({ session, token }) => {
      console.log("📱 Session callback - token.sub:", token.sub, "session:", session);
      if (token.sub) {
        return {
          ...session,
          user: {
            ...session.user,
            id: token.sub,
            lastActivityAt: token.lastActivityAt as Date | undefined,
          }
        }
      }
      return session;
    },
    jwt: async ({ token, user }) => {
      console.log("🔑 JWT callback - user:", user ? "present" : "null", "token:", token);
      if (user) {
        token.lastActivityAt = (user as any).lastActivityAt;
      }
      return token;
    },
    // signIn: async ({account, user, email, credentials}) => {
    //   if (!account) return false;
    //   const isNewUser = !("createdAt" in user && isDefined(user.createdAt));
    //   if (user.email && email?.verificationRequest) {
    //     // Note: req is not available in callbacks, you'll need to handle IP differently
    //     // const ip = getIpFromRequest(); // You'll need to implement this
    //     // if (rateLimiter && ip) {
    //     //   const { success } = await rateLimiter.limit(ip);
    //     //   if (!success) throw new Error("too-many-requests");
    //     // }
    //     if (!isEmailLegit(user.email)) throw new Error("email-not-legit");
    //   }
    //   if (
    //     env.DISABLE_SIGNUP &&
    //     isNewUser &&
    //     user.email &&
    //     !env.ADMIN_EMAIL?.includes(user.email)
    //   ) {
    //     const { invitations, workspaceInvitations } =
    //       await getNewUserInvitations(prisma, user.email);
    //     if (invitations.length === 0 && workspaceInvitations.length === 0)
    //       throw new Error("sign-up-disabled");
    //   }
    //   return await accountHasRequiredOAuthGroups(account);
    // }
  }
}

export const {
  auth,
  handlers: authHandlers,
  signIn,
  signOut,
} = NextAuth(authOptions);