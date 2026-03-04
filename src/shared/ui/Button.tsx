import type { CSSProperties, ButtonHTMLAttributes } from "react";
import { useTheme } from "../../theme/themeContext";

type ButtonVariant = "primary" | "secondary" | "outline";

type Props = {
  label: string;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ label, variant = "primary", style, ...props }: Props) => {
  const { colors, spacing } = useTheme();

  const variantStyles: Record<ButtonVariant, CSSProperties> = {
    primary: {
      backgroundColor: colors.primary,
      color: colors.primaryText,
      border: `1px solid ${colors.primary}`,
    },
    secondary: {
      backgroundColor: colors.secondary,
      color: colors.text,
      border: `1px solid ${colors.secondary}`,
    },
    outline: {
      backgroundColor: "transparent",
      color: colors.text,
      border: `1px solid ${colors.border}`,
    },
  };

  return (
    <button
      type="button"
      {...props}
      style={{
        padding: `${spacing.sm}px ${spacing.lg}px`,
        borderRadius: spacing.sm,
        fontWeight: 600,
        cursor: props.disabled ? "not-allowed" : "pointer",
        opacity: props.disabled ? 0.6 : 1,
        transition: "opacity 0.2s ease",
        ...variantStyles[variant],
        ...style,
      }}
    >
      {label}
    </button>
  );
};

export default Button;
