import { cn } from "@typebot-clone.io/ui";
import React from "react";

export const DividerWithText = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn("flex items-center bg-gray-4", className)}>
      <div className="flex-1">
        <div className="h-px bg-gray-5" />
      </div>
      <span className="px-3 font-medium text-gray-8">{children}</span>
      <div className="flex-1">
        <div className="h-px bg-gray-5" />
      </div>
    </div>
  );
};
