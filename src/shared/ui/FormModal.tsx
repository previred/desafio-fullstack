import React, { memo, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { useTheme } from "../../theme/themeContext";
import Button from "./Button";
import { Input } from "./Input";
import { getTodayDate } from "../../features/users/helpers/getTodayDate";
import type { UserRow } from "../../features/users/types/users.interface";

type UserFormValues = {
    name: string;
    email: string;
    createdAt: string;
};

type Props = {
    open: boolean;
    onClose: () => void;
    onSubmit: (values: UserFormValues, ctx: { mode: "create" | "edit"; userId?: string }) => void | Promise<void>;
    user?: UserRow | null;
    isSubmitting?: boolean;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function FormModal({
    open,
    onClose,
    onSubmit,
    user,
    isSubmitting = false,
}: Props) {
    const { colors } = useTheme();

    const mode: "create" | "edit" = user ? "edit" : "create";

    const initialValues = useMemo<UserFormValues>(() => {
        if (user) {
            return {
                name: user.name ?? "",
                email: user.email ?? "",
                createdAt: user.createdAt ?? "",
            };
        }

        return {
            name: "",
            email: "",
            createdAt: getTodayDate(),
        };
    }, [user]);

    const [values, setValues] = useState<UserFormValues>(initialValues);

    const [touched, setTouched] = useState({
        name: false,
        email: false,
    });

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    const errors = useMemo(() => {
        const e: Partial<Record<"name" | "email", string>> = {};

        if (!values.name.trim()) e.name = "El nombre es requerido";

        if (!values.email.trim()) e.email = "El email es requerido";
        else if (!emailRegex.test(values.email.trim())) e.email = "Email inválido";

        return e;
    }, [values]);

    const isValid = Object.keys(errors).length === 0;

    const handleChange =
        (key: keyof Pick<UserFormValues, "name" | "email">) =>
            (e: React.ChangeEvent<HTMLInputElement>) => {
                setValues((prev) => ({ ...prev, [key]: e.target.value }));
            };

    const handleBlur =
        (key: keyof Pick<UserFormValues, "name" | "email">) =>
            () => {
                setTouched((prev) => ({ ...prev, [key]: true }));
            };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setTouched({ name: true, email: true });

        if (!isValid) return;

        await onSubmit(values, { mode, userId: user?.id });
    };

    if (!open) return null;


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
            {/* Backdrop */}
            <button
                aria-label="Cerrar modal"
                onClick={onClose}
                className="absolute inset-0 cursor-pointer"
            />

            {/* Dialog */}
            <div
                role="dialog"
                aria-modal="true"
                className="relative w-full max-w-lg rounded-2xl border p-6 shadow-2xl"
                style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                }}
            >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold">
                            {mode === "create" ? "Crear usuario" : "Editar usuario"}
                        </h2>

                        <p className="mt-1 text-sm" style={{ color: colors.mutedText }}>
                            {mode === "create"
                                ? "Completa los campos para crear un nuevo usuario."
                                : "Actualiza los datos del usuario seleccionado."}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 cursor-pointer transition hover:bg-white/5"
                        aria-label="Cerrar"
                        disabled={isSubmitting}
                        style={{ color: colors.mutedText }}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {/* Nombre */}
                    <div>
                        <label className="mb-1 block text-sm" style={{ color: colors.mutedText }}>
                            Nombre
                        </label>

                        <Input
                            value={values.name}
                            onChange={handleChange("name")}
                            onBlur={handleBlur("name")}
                            placeholder="Ej: Carlos Mendoza"
                            hasError={!!(touched.name && errors.name)}
                        />

                        {touched.name && errors.name && (
                            <p className="mt-1 text-sm" style={{ color: colors.danger }}>
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block text-sm" style={{ color: colors.mutedText }}>
                            Email
                        </label>

                        <Input
                            value={values.email}
                            onChange={handleChange("email")}
                            onBlur={handleBlur("email")}
                            placeholder="Ej: carlos@empresa.com"
                            inputMode="email"
                            autoComplete="email"
                            hasError={!!(touched.email && errors.email)}
                        />

                        {touched.email && errors.email && (
                            <p className="mt-1 text-sm" style={{ color: colors.danger }}>
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl cursor-pointer border px-4 py-2.5 text-sm font-medium transition hover:bg-white/5"
                            style={{
                                borderColor: colors.border,
                                color: colors.text,
                            }}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </button>

                        <Button
                            label={
                                isSubmitting
                                    ? "Guardando..."
                                    : mode === "create"
                                        ? "Crear"
                                        : "Guardar cambios"
                            }
                            type="submit"
                            disabled={!isValid || isSubmitting}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}

export default memo(FormModal)