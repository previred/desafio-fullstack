import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { userSchema, type UserFormData } from '../../schemas';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { DatePicker } from '../ui/DatePicker';
import type { User as UserType } from '../../types';

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
  initialData?: UserType;
  isLoading?: boolean;
}

export const UserForm = ({ onSubmit, onCancel, initialData, isLoading }: UserFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: initialData ? {
      nombres: initialData.nombres,
      apellidos: initialData.apellidos,
      rut: initialData.rut,
      dv: initialData.dv,
      fechaNacimiento: initialData.fechaNacimiento,
      correoElectronico: initialData.correoElectronico,
      contrasena: initialData.contrasena
    } : undefined
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <Input
            label="Nombres"
            placeholder="Ej: Juan Carlos"
            error={errors.nombres?.message}
            {...register('nombres')}
          />
        </div>

        <div className="relative">
          <Input
            label="Apellidos"
            placeholder="Ej: Perez Lopez"
            error={errors.apellidos?.message}
            {...register('apellidos')}
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <div className="col-span-3">
          <Input
            label="RUT"
            type="number"
            placeholder="12345678"
            error={errors.rut?.message}
            {...register('rut', { valueAsNumber: true })}
          />
        </div>
        <div>
          <Input
            label="DV"
            placeholder="K"
            maxLength={1}
            className="text-center uppercase"
            error={errors.dv?.message}
            {...register('dv')}
          />
        </div>
      </div>

      <Controller
        name="fechaNacimiento"
        control={control}
        render={({ field }) => (
          <DatePicker
            label="Fecha de Nacimiento"
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.fechaNacimiento?.message}
            placeholder="Seleccionar fecha de nacimiento"
          />
        )}
      />

      <Input
        label="Correo Electronico"
        type="email"
        placeholder="usuario@empresa.com"
        error={errors.correoElectronico?.message}
        {...register('correoElectronico')}
      />

      <div className="relative">
        <Input
          label="Contrasena"
          type={showPassword ? 'text' : 'password'}
          placeholder="Minimo 8 caracteres"
          error={errors.contrasena?.message}
          {...register('contrasena')}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Ocultar contrasena' : 'Mostrar contrasena'}
          aria-pressed={showPassword}
          className="absolute right-4 top-[38px] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
        <p className="mt-1.5 text-xs text-[var(--text-muted)]">
          Debe contener mayusculas, minusculas y numeros
        </p>
      </div>

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-[var(--border-light)]">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Guardar Cambios' : 'Crear Usuario'}
        </Button>
      </div>
    </form>
  );
};
