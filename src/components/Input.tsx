import type { InputHTMLAttributes, ReactNode } from "react";
import "../App.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
}

// Login aur Signup dono pages isi Input component ko reuse karte hain,
// taake har form field ka markup dobara na likhna paray.
export default function Input({ label, icon, className = "", ...rest }: InputProps) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <div className="field__control">
        {icon && <span className="field__icon">{icon}</span>}
        <input
          className={`field__input ${icon ? "field__input--with-icon" : ""} ${className}`}
          {...rest}
        />
      </div>
    </label>
  );
}