import { useTranslate } from "@tolgee/react";
import { Button } from "@typebot-clone.io/ui";
import { getProviders, signIn, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import React from "react";
import { useState } from "react";
import { stringify } from "qs";
import { GoogleLogo } from "./logos/GoogleLogo";
import { omit } from "../../../../packages/lib/src/utils";

type Props = {
  providers: Awaited<ReturnType<typeof getProviders>> | undefined;
};

export const SocialLoginButtons = ({ providers }: Props) => {
  const { t } = useTranslate();
  const { query } = useRouter();
  const { status } = useSession();
  const [authLoading, setAuthLoading] = useState<string>();

  const handleSignIn = async (provider: string) => {
    setAuthLoading(provider);
    await signIn(provider, {
      callbackUrl:
        query.callbackUrl?.toString() ??
        `/typebots?${stringify(omit(query, "error", "callbackUrl"))}`,
    });
    setTimeout(() => setAuthLoading(undefined), 3000);
  };

  const handleGoogleClick = () => handleSignIn("google");

  return (
    <div className="flex flex-col gap-2">
      {providers?.google && (
        <Button
          onClick={handleGoogleClick}
          disabled={
            ["loading", "authenticated"].includes(status) ||
            authLoading === "google"
          }
          variant="outline-secondary"
        >
          <GoogleLogo />
          {t("auth.socialLogin.googleButton.label")}
        </Button>
      )}
    </div>
  );
};
