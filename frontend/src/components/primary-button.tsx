import React, { ButtonHTMLAttributes } from "react";

interface PrimaryButtonProps {
    text: string;
    onClick?: () => void;
    disabled?: boolean;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
    color?: string
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    text,
    onClick,
    disabled = false,
    type = "button",
    color = "bg-blue-500"
}) => {
    return (
        <button
            className={`${color} disabled:bg-blue-950  text-white font-bold py-1.5 px-3 rounded`}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            {text}
        </button>
    );
};

export default PrimaryButton;
