"use client";

import { useRef, type ChangeEvent, type KeyboardEvent, type TextareaHTMLAttributes } from "react";
import { TEXT_FIELD } from "@/constants";
import { useAutoResize } from "@/hooks/useAutoResize";
import { cn } from "@/utils";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** `.input.textarea.auto-grow` — crece con el contenido entre un mínimo y un máximo. */
  autoGrow?: boolean;
  /** Ignora los saltos de línea (Enter y pegados): para URLs largas que deben verse completas. */
  singleLine?: boolean;
  /** Tipografía monoespaciada. */
  mono?: boolean;
}

/** `.input.textarea` */
export function TextArea({
  autoGrow = false,
  singleLine = false,
  mono = false,
  className,
  onChange,
  onKeyDown,
  value,
  ...props
}: TextAreaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useAutoResize(ref, value, autoGrow);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (singleLine && event.key === TEXT_FIELD.enterKey) event.preventDefault();
    onKeyDown?.(event);
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (singleLine) {
      event.target.value = event.target.value.replace(TEXT_FIELD.lineBreaks, "");
    }
    onChange?.(event);
  };

  return (
    <textarea
      ref={ref}
      className={cn("input", "textarea", mono && "mono", autoGrow && "auto-grow", className)}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}
