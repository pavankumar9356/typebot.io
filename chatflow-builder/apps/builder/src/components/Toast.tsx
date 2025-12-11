import { Toast as ToastPrimitive } from "@base-ui-components/react/toast";
import React from "react";
import { z } from "zod";

// Add missing utility function
const cn = (...classes: (string | undefined)[]) =>
  classes.filter(Boolean).join(" ");

export const ToastProvider = ToastPrimitive.Provider;

const List = ({
  className,
  CodeEditor,
  ...props
}: ToastPrimitive.Viewport.Props & {
  CodeEditor: ({
    isReadOnly,
    value,
    lang,
  }: {
    isReadOnly: boolean;
    value: string;
    lang: "shell" | "json";
  }) => JSX.Element;
}) => {
  const { toasts } = ToastPrimitive.useToastManager();

  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        {...props}
        className={cn(
          "fixed top-auto right-[1rem] bottom-[1rem] mx-auto flex w-[250px] sm:right-[2rem] sm:bottom-[2rem] sm:w-96 z-10",
          className
        )}
      >
        {toasts.map((toast) => {
          const data = toastDataSchema.optional().parse(toast.data);

          return (
            <ToastPrimitive.Root
              key={toast.id}
              toast={toast}
              className={cn(
                "absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+calc(min(var(--toast-index),10)*-15px)))_scale(calc(max(0,1-(var(--toast-index)*0.1))))] rounded-lg border bg-gray-1 bg-clip-padding p-4 shadow-lg transition-all [transition-property:opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] select-none after:absolute after:bottom-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
                "duration-300 data-[ending-style]:opacity-0 data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[ending-style]:[&:not([data-limited])]:[transform:translateY(150%)]",
                data?.details ? "w-full" : "w-[300px]",
                className
              )}
              style={{
                ["--gap" as string]: "1rem",
                ["--offset-y" as string]:
                  "calc(var(--toast-offset-y) * -1 +  (var(--toast-index) * var(--gap) * -1) + var(--toast-swipe-movement-y)) )",
              }}
            >
              <div className="flex flex-col ga-2">
                <div className="flex items-start gap-2.5">
                  <ToastIcon
                    type={toast.type}
                    className={
                      !toast.title || !toast.description ? "size-4" : "size-5"
                    }
                  />
                  <div className="flex flex-1 flex-col gap-2 justify-center h-full">
                    <div className="flex flex-col gap-0.5">
                      <ToastPrimitive.Title className="text-base pr-5" />
                      <ToastPrimitive.Description />
                    </div>
                    {toast.actionProps && (
                      <div className="flex justify-end">
                        <Button variant="secondary" size="sm">
                          {...toast.actionProps}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </ToastPrimitive.Root>
          );
        })}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  );
};

const toastDataSchema = z.object({
  details: z
    .object({
      lang: z.enum(["shell", "json"]),
      content: z.string(),
    })
    .optional(),
});

type ToastData = z.infer<typeof toastDataSchema>;

export type ToastType = "error" | "success" | "info";

export const Toast = {
  List,
  createToastManager: ToastPrimitive.createToastManager,
};
