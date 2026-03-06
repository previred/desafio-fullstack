import { useState, useEffect, useRef } from "react";
import type { UsuarioRequest, UsuarioResponse } from "../types/Usuario";

interface UsuarioFormProps {
  onSubmit: (usuario: UsuarioRequest) => Promise<void>;
  initialData?: UsuarioResponse | null;
  onCancel: () => void;
}

const emptyForm: UsuarioRequest = {
  nombres: "",
  apellidos: "",
  rut: 0,
  dv: "",
  fechaNacimiento: "",
  correoElectronico: "",
  contrasena: "",
};

const UsuarioForm = ({ onSubmit, initialData, onCancel }: UsuarioFormProps) => {
  const [formData, setFormData] = useState<UsuarioRequest>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        nombres: initialData.nombres,
        apellidos: initialData.apellidos,
        rut: initialData.rut,
        dv: initialData.dv,
        fechaNacimiento: initialData.fechaNacimiento,
        correoElectronico: initialData.correoElectronico,
        contrasena: "",
      });
    } else {
      setFormData(emptyForm);
    }
    setError(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rut" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.rut || formData.rut <= 0) {
      setError("El RUT debe ser un número válido mayor a 0.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData(emptyForm);
    } catch {
      setError("Ocurrió un error al guardar. Verifica los datos e intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const isEditing = !!initialData;

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="form-card">
      <h2>{isEditing ? "Editar Usuario" : "Crear Usuario"}</h2>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="nombres">Nombres *</label>
          <input className="form-input" id="nombres" type="text" name="nombres" value={formData.nombres} onChange={handleChange} required />
        </div>
        <div className="form-field">
          <label htmlFor="apellidos">Apellidos *</label>
          <input className="form-input" id="apellidos" type="text" name="apellidos" value={formData.apellidos} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="rut">RUT *</label>
          <input className="form-input" id="rut" type="number" name="rut" value={formData.rut || ""} onChange={handleChange} required placeholder="12345678" />
        </div>
        <div className="form-field-small">
          <label htmlFor="dv">DV *</label>
          <input className="form-input" id="dv" type="text" name="dv" value={formData.dv} onChange={handleChange} required maxLength={1} placeholder="K" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="fechaNacimiento">Fecha de Nacimiento *</label>
          <input className="form-input" id="fechaNacimiento" type="date" name="fechaNacimiento" value={formData.fechaNacimiento} onChange={handleChange} required />
        </div>
        <div className="form-field">
          <label htmlFor="correoElectronico">Correo Electrónico *</label>
          <input className="form-input" id="correoElectronico" type="email" name="correoElectronico" value={formData.correoElectronico} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contrasena">Contraseña *{isEditing ? " (reingresar)" : ""}</label>
          <input className="form-input" id="contrasena" type="password" name="contrasena" value={formData.contrasena} onChange={handleChange} required minLength={6} />
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting ? "Guardando..." : isEditing ? "Actualizar" : "Crear"}
        </button>
        <button type="button" onClick={onCancel} disabled={submitting} className="btn btn-secondary">
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default UsuarioForm;
