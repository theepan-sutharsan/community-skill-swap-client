import { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export function Textarea({ label, style, ...props }: TextareaProps) {
  return (
    <div style={{ marginBottom: "12px" }}>
      {label && (
        <label style={{ display: "block", marginBottom: "4px", fontWeight: "bold" }}>
          {label}
        </label>
      )}
      <textarea
        style={{
          width: "100%",
          padding: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
          ...style,
        }}
        rows={4}
        {...props}
      />
    </div>
  );
}
