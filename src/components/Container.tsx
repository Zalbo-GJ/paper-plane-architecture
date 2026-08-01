import { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-[min(calc(100%-48px),1680px)] max900:w-[min(calc(100%-30px),1440px)] ${className}`}
    >
      {children}
    </div>
  );
}
