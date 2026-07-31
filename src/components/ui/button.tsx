import * as React from "react";
import { Link } from "@/i18n/navigation";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

function isExternalHref(href: string) {
  return (
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("#")
  );
}

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium tracking-wide transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 min-h-11 px-6",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-terracotta-deep hover:text-warm-white motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.97]",
        secondary:
          "bg-transparent text-foreground border border-foreground hover:bg-foreground hover:text-background motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.97]",
        terracotta:
          "bg-terracotta-deep text-warm-white hover:bg-foreground hover:text-background motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.97]",
        ghost: "bg-transparent text-foreground hover:bg-surface motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.97]",
        link: "bg-transparent underline text-foreground p-0 min-h-0 h-auto",
      },
      size: {
        default: "h-11",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { className, variant, size, ...rest } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href) {
    const href = props.href;
    const { href: _href, ...anchorRest } =
      rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    void _href;
    if (isExternalHref(href)) {
      return (
        <a href={href} className={classes} {...anchorRest}>
          {props.children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {props.children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {props.children}
    </button>
  );
}
