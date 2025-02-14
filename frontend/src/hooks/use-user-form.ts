import { useState, useCallback, useMemo } from "react";
import { User } from "@/common/interfaces/user";
import useUsers from "./use-users";

interface UserFormState {
    id?: number | null;
    nombres: string;
    apellidos: string;
    rut: string;
    dv: string;
    fechaNacimiento: string;
    correoElectronico: string;
    contrasena: string;
}

export function useUserForm() {
    const { createUser, updateUser } = useUsers();

    const initialFormState = useMemo<UserFormState>(() => ({
        id: null,
        nombres: "",
        apellidos: "",
        rut: "",
        dv: "",
        fechaNacimiento: "",
        correoElectronico: "",
        contrasena: ""
    }), []);

    const [formState, setFormState] = useState<UserFormState>(initialFormState);

    const resetForm = useCallback(() => {
        setFormState(initialFormState);
    }, [initialFormState]); // Ahora tiene una referencia estable

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({
            ...prevState,
            [name]: value
        }));
    }, []);

    const getUserForSubmit = useCallback((): User => ({
        ...formState,
        rut: Number(formState.rut) || 0,
    }), [formState]);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        const userForSubmit = getUserForSubmit();
        try {
            if (!userForSubmit?.id) {
            
                const success = await createUser(userForSubmit);
                if (success) {
                    resetForm();
                }
            } else {
                await updateUser(userForSubmit)
            }
        } catch (error) {
            console.error("Error submitting form:", error);
        }
    }, [createUser, getUserForSubmit, resetForm]);


    const initializeForm = useCallback((userId: number, users: User[]) => {
        if (!userId || users.length === 0) return;

        const user = users.find(u => u.id === userId);
        if (!user) return;

        setFormState({
            apellidos: user.apellidos,
            contrasena: user.contrasena ?? "",
            correoElectronico: user.correoElectronico,
            dv: user.dv,
            fechaNacimiento: new Date(user.fechaNacimiento).toISOString().split("T")[0],
            nombres: user.nombres,
            rut: user.rut.toString(),
            id: user.id ?? 0,
        });
    }, []);

    return {
        formState,
        handleChange,
        handleSubmit,
        resetForm,
        setFormState,
        initializeForm
    };
}
