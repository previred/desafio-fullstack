import { useEffect, useState } from "react";
import type { User, UserFormData } from "../../types/user";
import * as yup from "yup";
import "../../styles/form.css";
import { userSchema } from "../../validations/userSchema";

interface UserFormProps {
  user?: User | null;
  onSubmit: (data: UserFormData) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: UserFormData = {
  nombres: "",
  apellidos: "",
  rut: 0,
  dv: "",
  fechaNacimiento: "",
  correoElectronico: "",
  contrasena: "",
};

function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof UserFormData, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);

  const validate = async (): Promise<boolean> => {
    try {
      await userSchema(!!user).validate(form, { abortEarly: false });
      setErrors({});
      return true;
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const newErrors: Partial<Record<keyof UserFormData, string>> = {};
        err.inner.forEach((e) => {
          if (e.path) newErrors[e.path as keyof UserFormData] = e.message;
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  useEffect(() => {
    if (user) {
      setForm({
        nombres: user.nombres,
        apellidos: user.apellidos,
        rut: user.rut,
        dv: user.dv,
        fechaNacimiento: user.fechaNacimiento,
        correoElectronico: user.correoElectronico,
        contrasena: user.contrasena,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "rut" ? Number(value) : value,
    }));
    if (errors[name as keyof UserFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!(await validate())) return;
    setSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  };

  const fields: Array<{
    name: keyof UserFormData;
    label: string;
    type: string;
    placeholder: string;
  }> = [
    {
      name: "nombres",
      label: "Nombres",
      type: "text",
      placeholder: "Pedro",
    },
    {
      name: "apellidos",
      label: "Apellidos",
      type: "text",
      placeholder: "Apellido",
    },
    {
      name: "rut",
      label: "RUT (sin DV)",
      type: "number",
      placeholder: "12345678",
    },
    { name: "dv", label: "Dígito Verificador", type: "text", placeholder: "K" },
    {
      name: "fechaNacimiento",
      label: "Fecha de Nacimiento",
      type: "date",
      placeholder: "",
    },
    {
      name: "contrasena",
      label: user ? "Nueva Contraseña (opcional)" : "Contraseña",
      type: "password",
      placeholder: "••••••••",
    },
    {
      name: "correoElectronico",
      label: "Correo Electrónico",
      type: "email",
      placeholder: "correo@ejemplo.cl",
    },
  ];

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {fields.map(({ name, label, type, placeholder }) => (
            <div
              key={name}
              className={`form-group ${name === "correoElectronico" ? "full-width" : ""}`}
            >
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={form[name] as string}
                onChange={handleChange}
                className={errors[name] ? "input-error" : ""}
                maxLength={name === "dv" ? 1 : undefined}
              />
              {errors[name] && (
                <span className="error-msg">{errors[name]}</span>
              )}
            </div>
          ))}
        </div>
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? "Guardando..." : user ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </>
  );
}

export default UserForm;
