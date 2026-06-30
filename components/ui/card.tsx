import { ReactNode } from "react";

type CardProps = {
  title?: string;
  children: ReactNode;
};

/* Simple box - easy to understand for beginners */
export function Card({ title, children }: CardProps) {
  return (
    <div className="box">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}
