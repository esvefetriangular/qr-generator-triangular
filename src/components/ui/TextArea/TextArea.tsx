import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/utils";

/** `.input.textarea` */
export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn("input", "textarea", className)} {...props} />;
}
