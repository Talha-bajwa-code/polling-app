import type { ReactNode } from "react";
import { Vote } from "lucide-react";
import "../App.css";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

// Login.tsx aur Signup.tsx dono is layout ko reuse karte hain —
// gradient background, brand logo, card sirf yahan ek baar likha gaya hai.
export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__container">
        <div className="auth-layout__header">
          <div className="auth-layout__mark">
            <Vote size={24} />
          </div>
          <h1 className="auth-layout__title">{title}</h1>
          <p className="auth-layout__subtitle">{subtitle}</p>
        </div>

        <div className="auth-layout__card">{children}</div>

        <div className="auth-layout__footer">{footer}</div>
      </div>
    </div>
  );
}