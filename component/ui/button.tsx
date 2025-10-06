// components/Button.tsx
"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  loading = false,
  className,
  disabled,
  ...props
}) => {
  const baseClasses =
    "w-full py-2 px-4  shadow-lg text-lg rounded-2xl font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variantClasses = {
    primary:
      "bg-[#2CAF51] text-white hover:bg-green-700 focus:ring-green-500 disabled:bg-green-400",
    secondary:
      "bg-green-100 text-green-800 hover:bg-green-200 focus:ring-green-400 disabled:bg-green-50",
    outline:
      "border border-green-500 text-green-700 hover:bg-green-50 focus:ring-green-400 disabled:opacity-70",
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={clsx(baseClasses, variantClasses[variant], className)}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="animate-spin h-4 w-4" />
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
