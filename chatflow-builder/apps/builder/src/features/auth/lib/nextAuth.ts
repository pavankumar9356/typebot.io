import NextAuth from "next-auth/next";
import { createAuthPrismaAdapter } from '../helpers/createAuthPrismaAdapter';
import { datesAreOnSameDay } from "../helpers/datesAreOnSameDay";
import { env } from "@typebot-clone.io/env";
import prisma from "@typebot-clone.io/prisma"
import {providers} from "./providers"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: createAuthPrismaAdapter(prisma),
  secret: env.ENCRYPTION_SECRET,
  providers,
  pages: {
    signIn: "/signin",
    newUser: env.NEXT_PUBLIC_ONBOARDING_TYPEBOT_ID ? "/onboarding" : undefined,
    error: "/signin"
  },
  events: {

      session: async ({ session, token }) => {
        if(session.user?.id && session.user.lastActivityAt && datesAreOnSameDay(session.user.lastActivityAt, new Date())){
          await prisma.user.updateMany({
            where: {id: session.user.id},
            data: {lastActivityAt: new Date()}
          })
        }
        // Note: req is not available in events, you'll need to handle cookies differently
      },

      signIn: async ({user, isNewUser, account}) => {
        if(!user.id) return;

        if(isNewUser){
          return;
        }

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
})