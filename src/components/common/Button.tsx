import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

const variants = {
  primary:
    "bg-temple-red text-white hover:bg-[#360303] hover:shadow-[0_15px_35px_-5px_rgba(74,4,4,0.4)]",
  secondary:
    "bg-white text-temple-red border border-temple-red hover:bg-temple-red hover:text-white hover:shadow-[0_15px_35px_-5px_rgba(74,4,4,0.3)]",
  outline:
    "bg-transparent text-white border border-white/60 hover:bg-white/15 hover:border-white hover:shadow-[0_15px_35px_-5px_rgba(255,255,255,0.2)]",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1da851] hover:shadow-[0_15px_35px_-5px_rgba(37,211,102,0.4)]",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-8 py-3 text-sm",
  lg: "px-10 py-4 text-base",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: ButtonProps) {

  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide rounded-xl transition-all duration-700 ease-out hover:-translate-y-1 active:scale-95 active:translate-y-0 cursor-pointer";

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
