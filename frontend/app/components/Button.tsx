"use client";

import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
};

export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        rounded-xl
        font-semibold
        transition
        active:opacity-80
        disabled:opacity-50
        ${className}
      `}
    >
      {children}
    </button>
  );
}
