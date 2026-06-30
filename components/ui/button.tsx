import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

export function Button({
  variant = "primary",
  children,
  style,
  ...props
}: ButtonProps) {
  let background = "#0066cc";
  let color = "white";

  if (variant === "secondary") {
    background = "#e0e0e0";
    color = "#333";
  }
  if (variant === "danger") {
    background = "#cc0000";
    color = "white";
  }

  return (
    <button
      style={{
        padding: "8px 16px",
        background,
        color,
        border: "1px solid #ccc",
        cursor: "pointer",
        fontSize: "16px",
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
