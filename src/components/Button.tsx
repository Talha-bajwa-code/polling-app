import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import "../App.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
}

// Yeh ek hi Button component poori app (login, signup, poll page) mein
// reuse hota hai — is liye button styling kahin bhi dobara nahi likhni parti.
const variantClass: Record<string, string> = {
  primary: "btn--primary",
  outline: "btn--outline",
  ghost: "btn--ghost",
  danger: "btn--danger",
};

export default function Button({
  children,
  variant = "primary",
  loading = false,
  icon,
  fullWidth = false,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`btn ${variantClass[variant]} ${fullWidth ? "btn--full" : ""} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 size={18} className="spin" /> : icon}
      {children}
    </button>
  );
}