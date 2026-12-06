"use client";
import * as React from "react";
import { Controller, FormProvider, useFormContext, type ControllerProps, type FieldPath, type FieldValues } from "react-hook-form";
import { cn } from "@/lib/utils";
export const Form = FormProvider;
export function FormField<T extends FieldValues, N extends FieldPath<T>>(props: ControllerProps<T, N>) { return <Controller {...props} />; }
export const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("space-y-2", className)} {...props} />);
FormItem.displayName = "FormItem";
export function FormLabel({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) { return <label className={cn("text-sm font-medium leading-none", className)} {...props} />; }
export function FormControl({ children }: { children: React.ReactElement }) { return children; }
export function FormDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) { return <p className={cn("text-sm text-muted-foreground", className)} {...props} />; }
export function FormMessage({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) { const { formState: { errors } } = useFormContext(); return <p className={cn("text-sm font-medium text-destructive", className)} {...props}>{props.children ?? Object.values(errors).map((error) => (error as { message?: string })?.message).find(Boolean)}</p>; }
