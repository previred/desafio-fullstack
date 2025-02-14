'use client'

import InputField from "@/components/Imput-field";
import MenuContainer from "@/components/menu-container";
import PrimaryButton from "@/components/primary-button";
import { useUserForm } from "@/hooks/use-user-form";

export default function UserCreateForm() {

    const {
        formState,
        handleChange,
        handleSubmit,
        resetForm
    } = useUserForm();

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
                <InputField
                    label="Contraseña"
                    type="password"
                    value={formState.contrasena}
                    onChange={handleChange}
                    id="contrasena"
                    name="contrasena"
                    placeholder="Ingrese la contraseña"
                    required
                />
                <div className="col-span-2 flex justify-between">
                    <PrimaryButton
                        color="bg-gray-500"
                        text={"Limpiar campos"}
                        type="button"
                        onClick={resetForm}
                    />
                    <PrimaryButton
                        text={"Crear Usuario"}
                        type="submit"
                    />
                </div>
            </form>
        </MenuContainer>
    );
}
