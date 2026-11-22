import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg" | "sm";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-gradient-brand text-white hover:brightness-[1.06] border border-transparent shadow-glow",
  secondary:
    "bg-white text-text border border-border hover:border-primary/35 hover:bg-primary-soft/50",
  ghost: "bg-transparent text-primary hover:bg-primary-soft border border-transparent",
  dark: "bg-white text-dark hover:bg-white/90 border border-transparent",
};

const sizeClass: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-11 px-5 text-sm md:text-[0.95rem]",
  lg: "min-h-12 px-6 text-base",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function baseClass(
  variant: Variant,
  size: Size,
  className: string,
): string {
  return [
    "inline-flex max-w-full min-w-0 items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-60",
    variantClass[variant],
    sizeClass[size],
    className,
  ].join(" ");
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...rest
  } = props;
  const classes = baseClass(variant, size, className);

  if ("href" in props && props.href) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("https://wa.me");
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...linkRest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
