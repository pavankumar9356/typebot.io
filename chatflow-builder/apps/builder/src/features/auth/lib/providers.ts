import { env } from "@typebot-clone.io/env";
import type { Provider } from "next-auth/providers/index";
import GitHubProvider from "next-auth/providers/github"
import EmailProvider from "next-auth/providers/email"

export const providers: Provider[] = []

// // Email provider (nodemailer)
// if(env.SMTP_HOST && env.SMTP_PORT && env.SMTP_USERNAME && env.SMTP_PASSWORD){
//   providers.push(
//     EmailProvider({
//       id: "nodemailer",
//       server: {
//         host: env.SMTP_HOST,
//         port: env.SMTP_PORT,
//         auth: {
//           user: env.SMTP_USERNAME,
//           pass: env.SMTP_PASSWORD,
//         },
//       },
//       from: env.NEXT_PUBLIC_SMTP_FROM || "noreply@example.com",
//     })
//   )
// }

// GitHub OAuth provider
console.log("GitHub Env:", {
  GITHUB_CLIENT_ID: env.GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET: env.GITHUB_CLIENT_SECRET
});
if(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET){
  providers.push(
    GitHubProvider({
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true
    })
  )
}