import { Edit, PlusIcon, Trash2 } from "lucide-react";
import type { CSSProperties, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<{
  onClick?: () => void;
  appearance: "contained" | "outlined";
  variant: "primary" | "secondary";
  size: "sm" | "md" | "lg";
  icon?: "delete" | "add" | "edit";
}>;

export const Button = ({
  children,
  icon,
  appearance = "contained",
  variant = "primary",
  size = "md",
  onClick,
}: ButtonProps) => {
  const iconStyles = {
    add: <PlusIcon size={20} />,
    edit: <Edit size={20} />,
    delete: <Trash2 size={20} />
  }
  const appearanceStyles: Record<ButtonProps["appearance"], CSSProperties> = {
    outlined: {
      border: "solid purple",
      borderWidth: "2px",
      backgroundColor: "white",
      color: "black",
    },
    contained: {
      backgroundColor: "purple",
    },
  };
  const variantStyles: Record<ButtonProps["variant"], CSSProperties> = {
    primary: {
      backgroundColor: "purple",
      color: "white",
    },
    secondary: {
      backgroundColor: "green",
      color: "white",
    },
  };
  const sizeStyles: Record<ButtonProps["size"], CSSProperties> = {
    sm: {
      padding: "0.5rem",
    },
    md: {
      padding: "0.75rem",
    },
    lg: {
      padding: "1rem",
    },
  };

  return (
    <button
      style={{
        outline: "none",
        border: "none",
        cursor: "pointer",
        borderRadius: 10,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...appearanceStyles[appearance],
      }}
      onClick={onClick}
    >
      {icon ? iconStyles[icon] : null}
      {children}
    </button>
  );
};
