import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, style, ...props }: InputProps) {
  return (
    <div style={{ marginBottom: "12px" }}>
      {label && (
        <label style={{ display: "block", marginBottom: "4px", fontWeight: "bold" }}>
          {label}
        </label>
      )}
      <input
        style={{
          width: "100%",
          padding: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
          ...style,
        }}
        {...props}
      />
    </div>
  );
}
