import { env } from "@typebot-clone.io/env";
import type { Provider } from "next-auth/providers/index";
import GitHubProvider from "next-auth/providers/github"

export const providers: Provider[] = []


if(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET){
  providers.push(
    GitHubProvider({
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true
    })
  )
}