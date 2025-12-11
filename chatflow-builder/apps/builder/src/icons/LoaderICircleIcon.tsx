import React from "react";
import { Icon } from "./Icon";
import { cn } from "@typebot-clone.io/ui";

export const LoaderCircleIcon = ({
  className,
}: {
  className?: string;
}): React.ReactElement => (
  <Icon className={cn("size-7", className)}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </Icon>
);
