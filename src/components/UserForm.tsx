import { useState, useEffect } from "react"
import type { User } from "../types/User"

interface Props {
    initialData?: User
    onSubmit: (user: User) => void
}

export default function UserForm({ initialData, onSubmit }: Props) {

    const [formData, setFormData] = useState<User>({
        nombres: "",
        apellidos: "",
        rut: null,
        dv: "",
        fechaNacimiento: "",
        correoElectronico: "",
        contrasena: ""
    })

    const [errors, setErrors] = useState<any>({})

    useEffect(() => {
        if (initialData) setFormData(initialData)
    }, [initialData])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value } = e.target

        setFormData({
            ...formData,
            [name]: name === "rut" ? Number(value) : value
        })

    }

    const validate = () => {

        const newErrors: any = {}

        if (!formData.nombres.trim())
            newErrors.nombres = "El nombre es obligatorio"

        if (!formData.apellidos.trim())
            newErrors.apellidos = "El apellido es obligatorio"

        if (!formData.rut)
            newErrors.rut = "El RUT es obligatorio"

        if (!formData.dv)
            newErrors.dv = "El DV es obligatorio"

        if (!formData.fechaNacimiento)
            newErrors.fechaNacimiento = "La fecha es obligatoria"

        if (!formData.correoElectronico)
            newErrors.correoElectronico = "El correo es obligatorio"
        else if (!/\S+@\S+\.\S+/.test(formData.correoElectronico))
            newErrors.correoElectronico = "Correo inválido"

        if (!formData.contrasena)
            newErrors.contrasena = "La contraseña es obligatoria"
        else if (formData.contrasena.length < 6)
            newErrors.contrasena = "Debe tener al menos 6 caracteres"


        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {

        e.preventDefault()

        if (!validate()) return

        onSubmit(formData)

    }

    return (
        <form onSubmit={handleSubmit} style={styles.form}>

            <div style={styles.grid}>

                <div style={styles.field}>
                    <label style={styles.label}>Nombres</label>
                    <input
                        name="nombres"
                        value={formData.nombres}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.nombres && <span style={styles.error}>{errors.nombres}</span>}
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>Apellidos</label>
                    <input
                        name="apellidos"
                        value={formData.apellidos}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.apellidos && <span style={styles.error}>{errors.apellidos}</span>}
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>RUT</label>
                    <input
                        name="rut"
                        value={formData.rut || ""}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.rut && <span style={styles.error}>{errors.rut}</span>}
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>DV</label>
                    <input
                        name="dv"
                        value={formData.dv}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.dv && <span style={styles.error}>{errors.dv}</span>}
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>Fecha de Nacimiento</label>
                    <input
                        type="date"
                        name="fechaNacimiento"
                        value={formData.fechaNacimiento}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.fechaNacimiento && <span style={styles.error}>{errors.fechaNacimiento}</span>}
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>Correo Electrónico</label>
                    <input
                        name="correoElectronico"
                        value={formData.correoElectronico}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.correoElectronico && <span style={styles.error}>{errors.correoElectronico}</span>}
                </div>

                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                    <label style={styles.label}>Contraseña</label>
                    <input
                        type="password"
                        name="contrasena"
                        value={formData.contrasena}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    {errors.contrasena && <span style={styles.error}>{errors.contrasena}</span>}
                </div>

            </div>

            <button type="submit" style={styles.button}>
                Guardar Usuario
            </button>

        </form>
    )
}

const styles = {

    form: {
        background: "#F0E8D5",
        padding: "50px",
        borderRadius: "10px",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif"
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "25px"
    },

    field: {
        display: "flex",
        flexDirection: "column" as const
    },

    label: {
        marginBottom: "6px",
        fontWeight: 600,
        color: "#212844"
    },

    input: {
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "14px"
    },

    error: {
        color: "#a63d3d",
        fontSize: "12px",
        marginTop: "4px"
    },

    button: {
        width: "100%",
        padding: "12px",
        background: "#212844",
        color: "#F0E8D5",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        fontWeight: 600,
        cursor: "pointer"
    }

}