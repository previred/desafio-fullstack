import { useState, useEffect } from 'react';
import type { UserRequest, UserResponse } from '../types/user';

interface Props {
  initial?: UserResponse | null;
  onSubmit: (data: UserRequest) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

const empty: UserRequest = {
  nombres: '', apellidos: '', rut: 0, dv: '',
  fechaNacimiento: '', correoElectronico: '', contrasena: '',
};

type Errors = Partial<Record<keyof UserRequest, string>>;

export default function UserForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState<UserRequest>(empty);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (initial) {
      setForm({
        nombres: initial.nombres,
        apellidos: initial.apellidos,
        rut: initial.rut,
        dv: initial.dv,
        fechaNacimiento: initial.fechaNacimiento,
        correoElectronico: initial.correoElectronico,
        contrasena: '',
      });
    } else {
      setForm(empty);
    }
    setErrors({});
  }, [initial]);

  const validate = (): boolean => {
    const e: Errors = {};

    if (!form.nombres.trim())
      e.nombres = 'El campo nombres es obligatorio';

    if (!form.apellidos.trim())
      e.apellidos = 'El campo apellidos es obligatorio';

    if (!form.rut || form.rut <= 0)
      e.rut = 'El campo rut es obligatorio';

    if (!form.dv.trim())
      e.dv = 'El campo dv es obligatorio';
    else if (form.dv.trim().length !== 1)
      e.dv = 'El DV debe tener exactamente 1 carácter';

    if (!form.fechaNacimiento)
      e.fechaNacimiento = 'El campo fechaNacimiento es obligatorio';

    if (!form.correoElectronico.trim())
      e.correoElectronico = 'El campo correoElectronico es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correoElectronico))
      e.correoElectronico = 'El correoElectronico no tiene un formato válido';

    if (!initial) {
      if (!form.contrasena)
        e.contrasena = 'El campo contrasena es obligatorio';
      else if (form.contrasena.length < 8)
        e.contrasena = 'La contrasena debe tener al menos 8 caracteres';
    } else if (form.contrasena && form.contrasena.length < 8) {
      e.contrasena = 'La contrasena debe tener al menos 8 caracteres';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'rut' ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  };

  const fields: { name: keyof UserRequest; label: string; type?: string; placeholder?: string }[] = [
    { name: 'nombres', label: 'Nombres', placeholder: 'Sebastian Antonio' },
    { name: 'apellidos', label: 'Apellidos', placeholder: 'Ruiz Bustos' },
    { name: 'rut', label: 'RUT (sin dígito verificador)', type: 'number', placeholder: '12345678' },
    { name: 'dv', label: 'DV', placeholder: 'K' },
    { name: 'fechaNacimiento', label: 'Fecha de Nacimiento', type: 'date' },
    { name: 'correoElectronico', label: 'Correo Electrónico', type: 'email', placeholder: 'Ej: correo@dominio.com' },
    {
      name: 'contrasena',
      label: initial ? 'Nueva Contraseña (opcional míninmo 8 caracteres)' : 'Contraseña (mínimo 8 caracteres)',
      type: 'password',
      placeholder: '********',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {initial ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {fields.map(({ name, label, type = 'text', placeholder }) => (
            <div key={name} className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">{label}</label>
              <input
                name={name}
                type={type}
                value={form[name] as string}
                onChange={handleChange}
                placeholder={placeholder}
                className={`px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 focus:ring-violet-400 ${
                  errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors[name] && (
                <span className="text-xs text-red-500">{errors[name]}</span>
              )}
            </div>
          ))}
          <div className="flex gap-3 justify-end mt-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-200 disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-violet-700 text-white rounded-lg font-semibold text-sm hover:bg-violet-800 disabled:opacity-50"
            >
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}