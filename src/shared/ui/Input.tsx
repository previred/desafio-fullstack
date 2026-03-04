import type { CSSProperties, InputHTMLAttributes } from "react";
import { useTheme } from "../../theme/themeContext";

type Props = {
    hasError?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

export const Input = ({ hasError = false, style, ...props }: Props) => {
    const { colors, spacing } = useTheme();

    const inputStyle: CSSProperties = {
        width: "100%",
        padding: `${spacing.sm}px ${spacing.md}px`,
        borderRadius: spacing.sm,
        border: `1px solid ${hasError ? colors.danger : colors.border}`,
        backgroundColor: colors.background,
        color: colors.text,
        outline: "none",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    };

    return (
        <input
            {...props}
            style={{
                ...inputStyle,
                ...style,
            }}
        />
    );
};
