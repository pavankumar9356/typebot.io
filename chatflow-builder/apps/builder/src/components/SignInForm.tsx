import { useTranslate } from "@tolgee/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getProviders, signIn, useSession } from "next-auth/react";
import { useQueryState } from "nuqs";
import { TextLink } from "./TextLink";
import React from "react";
import type { FormEvent } from "react";
import { toast } from "../lib/toast";
import { Button, cn, Input, Alert, Otp, Field } from "@typebot-clone.io/ui";
import { sanitizeUrl } from "@braintree/sanitize-url";
import { LoaderCircleIcon } from "../icons/LoaderICircleIcon";
import { SocialLoginButtons } from "./SocialLoginButtons";
import { DividerWithText } from "../features/auth/components/DividerWithText";

// Placeholder for CheckmarkSquare02Icon - you'll need to import this from your icon library
const CheckmarkSquare02Icon = (): React.ReactElement => <span>✓</span>;

// Placeholder function - you'll need to implement this
const redirectToMagicLink = (code: string) => {
  console.log("Magic link code:", code);
};

type Props = {
  defaultEmail?: string;
  className?: string;
};

export const SignInForm = ({ defaultEmail, className }: Props) => {
  const { t } = useTranslate();
  const router = useRouter();
  const { status } = useSession();
  const [redirectPath] = useQueryState("redirectPath");
  const [authError, setAuthError] = useQueryState("error");

  const [emailValue, setEmailValue] = useState(defaultEmail ?? "");
  const [authLoading, setAuthLoading] = useState(false);

  const [isMagicCodeSent, setIsMagicCodeSent] = useState(false);

  const [providers, setProviders] =
    useState<Awaited<ReturnType<typeof getProviders>>>();

  const [isLoadingProviders, setIsLoadingProviders] = useState(true);
  const hasNoAuthProvider =
    !isLoadingProviders && Object.keys(providers ?? {}).length === 0;

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(redirectPath ? sanitizeUrl(redirectPath) : "/typebots");
      return;
    }

    (async () => {
      const providers = await getProviders();
      setProviders(providers ?? undefined);
      setIsLoadingProviders(false);
    })();
  }, [status, router]);

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (isMagicCodeSent) return;
    setAuthLoading(true);
    try {
      const response = await signIn("nodemailer", {
        email: emailValue,
        redirect: false,
      });
      if (response?.error) {
        if (response.error.includes("too-many-requests"))
          toast({
            type: "info",
            description: t("auth.signinErrorToast.tooManyRequests"),
          });
        else if (response.error.includes("sign-up-disabled"))
          toast({
            type: "info",
            description: t("auth.signinErrorToast.title"),
          });
        else if (response.error.includes("email-not-legit"))
          toast({
            description: t("errorMessage"),
            details: "Check server logs to see relevant error message.",
          });
      } else {
        setIsMagicCodeSent(true);
      }
    } catch (e) {
      toast({
        type: "info",
        description: "An error occured while signining in",
      });
    }
    setAuthLoading(false);
  };

  if (isLoadingProviders) return <LoaderCircleIcon className="animate-spin" />;
  if (hasNoAuthProvider)
    return (
      <p>
        {t("auth.noProvider.preLink")}{" "}
        <TextLink
          href="https://docs.typebot.io/self-hosting/configuration"
          isExternal
        >
          {t("auth.noProvider.link")}
        </TextLink>
      </p>
    );

  return (
    <div className={cn("flex flex-col gap-6 w-[330px]", className)}>
      {!isMagicCodeSent && (
        <>
          <SocialLoginButtons providers={providers} />
          {providers?.nodemailer && (
            <>
              <DividerWithText>{t("auth.orEmailLabel")}</DividerWithText>
              <form
                className="flex items-center gap-2"
                onSubmit={handleEmailSubmit}
              >
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="email@company.com"
                  required
                  value={emailValue}
                  onValueChange={setEmailValue}
                />
                <Button
                  type="submit"
                  disabled={
                    ["loading", "authenticated"].includes(status) ||
                    authLoading ||
                    isMagicCodeSent
                  }
                >
                  {t("auth.emailSubmitButton.label")}
                </Button>
              </form>
            </>
          )}
        </>
      )}
      {isMagicCodeSent && (
        <div className="flex flex-col gap-3">
          <Alert.Root variant="success">
            <CheckmarkSquare02Icon />
            <div className="flex flex-col gap-2">
              <Alert.Title>{t("auth.magicLink.title")}</Alert.Title>
              <Alert.Description>
                {t("auth.magiclink.description")}
              </Alert.Description>
            </div>
          </Alert.Root>
          <Field.Root>
            <Field.Label>Login code:</Field.Label>
            <Otp.Root maxLength={6} onComplete={redirectToMagicLink}>
              <Otp.Group>
                <Otp.Slot index={0} />
                <Otp.Slot index={1} />
                <Otp.Slot index={2} />
                <Otp.Slot index={3} />
                <Otp.Slot index={4} />
                <Otp.Slot index={5} />
              </Otp.Group>
            </Otp.Root>
          </Field.Root>
        </div>
      )}
    </div>
  );
};
