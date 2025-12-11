import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import { TolgeeProvider, useTolgeeSSR } from "@tolgee/react";
import "../styles/globals.css";
import { useRouter } from "next/router";
import { tolgee } from "../lib/tolgee";
import { NuqsAdapter } from "nuqs/adapters/next/pages";
import React from "react";
import { ThemeProvider } from "next-themes";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const ssrTolgee = useTolgeeSSR(tolgee, router.locale);
  return (
    <SessionProvider session={pageProps.session}>
      <TolgeeProvider tolgee={ssrTolgee}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
        >
          <NuqsAdapter>
            <Component {...pageProps} />
          </NuqsAdapter>
        </ThemeProvider>
      </TolgeeProvider>
    </SessionProvider>
  );
}
