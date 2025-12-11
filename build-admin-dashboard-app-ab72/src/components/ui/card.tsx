import type { HTMLAttributes, PropsWithChildren } from "react";
import { clsx } from "clsx";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-white/0 p-5 shadow-[0_25px_60px_rgba(2,6,23,0.45)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ children, className }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={clsx("flex items-center justify-between gap-3", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: PropsWithChildren<HTMLAttributes<HTMLHeadingElement>>) {
  return (
    <h3 className={clsx("text-sm font-semibold uppercase tracking-[0.2em] text-slate-400", className)}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <div className={clsx("mt-5", className)}>{children}</div>;
}
