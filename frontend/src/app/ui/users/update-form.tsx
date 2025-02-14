'use client'

import InputField from "@/components/Imput-field";
import MenuContainer from "@/components/menu-container";
import PrimaryButton from "@/components/primary-button";
import { useUserForm } from "@/hooks/use-user-form";
import useUsers from "@/hooks/use-users";
import { useEffect } from "react";


export default function UserUpdateForm({ userId }: { userId: number }) {

    const { users } = useUsers();
    const { formState, handleChange, handleSubmit, initializeForm } = useUserForm();

    useEffect(() => {
        initializeForm(userId, users);
    }, [userId, users, initializeForm]);

    return (

        <MenuContainer>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                    label="Nombres"
                    type="text"
                    value={formState.nombres}
                    onChange={handleChange}
                    id="nombres"
                    name="nombres"
                    placeholder="Ingrese los nombres"
                    required
                />
                <InputField
                    label="Apellidos"
                    type="text"
                    value={formState.apellidos}
                    onChange={handleChange}
                    id="apellidos"
                    name="apellidos"
                    placeholder="Ingrese los apellidos"
                    required
                />
                <InputField
                    label="RUT"
                    type="number"
                    value={formState.rut}
                    onChange={handleChange}
                    id="rut"
                    name="rut"
                    placeholder="Ingrese el RUT"
                    required
                />
                <InputField
                    label="Dígito Verificador (DV)"
                    type="text"
                    value={formState.dv}
                    onChange={handleChange}
                    id="dv"
                    name="dv"
                    placeholder="Ingrese el dígito verificador"
                    required
                    maxLength={1}
                />
                <InputField
                    label="Fecha de Nacimiento"
                    type="date"
                    value={formState.fechaNacimiento}
                    onChange={handleChange}
                    id="fechaNacimiento"
                    name="fechaNacimiento"
                    required
                    placeholder=""
                />
                <InputField
                    label="Correo Electrónico"
                    type="email"
                    value={formState.correoElectronico}
                    onChange={handleChange}
                    id="correoElectronico"
                    name="correoElectronico"
                    placeholder="Ingrese el correo electrónico"
                    required
                />
                <div className="col-span-2 flex justify-end">
                    <PrimaryButton
                        text={"Modificar Usuario"}
                        type="submit"
                    />
                </div>
            </form>
        </MenuContainer>
    );
}
