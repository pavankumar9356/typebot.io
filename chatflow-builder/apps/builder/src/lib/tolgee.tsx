import { Tolgee } from "@tolgee/react";
import { env } from "@typebot-clone.io/env";
import { FormatIcu } from "@tolgee/format-icu";
import en from "../i18n/en.json";

export const tolgee = Tolgee()
  .use(FormatIcu())
  .init({
    apiKey: env.NEXT_PUBLIC_TOLGEE_API_KEY,
    apiUrl: env.NEXT_PUBLIC_TOLGEE_API_URL,
    defaultLanguage: "en",
    availableLanguages: ["en"],
    fallbackLanguage: "en",
    staticData: {
      en,
    },
  });
