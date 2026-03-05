import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { UserRow } from './UserRow';
import type { User } from '../../types';

const mockUser: User = {
  id: 1,
  nombres: 'Juan',
  apellidos: 'Perez',
  rut: 12345678,
  dv: '5',
  fechaNacimiento: '1990-05-15',
  correoElectronico: 'juan@empresa.com',
  contrasena: 'Password123'
};

describe('UserRow', () => {
  it('muestra el nombre completo del usuario', () => {
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} />
      </tbody></table>
    );
    expect(screen.getByText('Juan Perez')).toBeInTheDocument();
  });

  it('muestra el RUT formateado', () => {
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} />
      </tbody></table>
    );
    expect(screen.getByText('12.345.678-5')).toBeInTheDocument();
  });

  it('muestra el correo electronico', () => {
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} />
      </tbody></table>
    );
    expect(screen.getByText('juan@empresa.com')).toBeInTheDocument();
  });

  it('ejecuta onEdit con el usuario al hacer click en editar', () => {
    const onEdit = vi.fn();
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={onEdit} onDelete={vi.fn()} />
      </tbody></table>
    );
    
    fireEvent.click(screen.getByRole('button', { name: /editar usuario juan perez/i }));
    expect(onEdit).toHaveBeenCalledWith(mockUser);
  });

  it('ejecuta onDelete con el usuario al hacer click en eliminar', () => {
    const onDelete = vi.fn();
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={vi.fn()} onDelete={onDelete} />
      </tbody></table>
    );
    
    fireEvent.click(screen.getByRole('button', { name: /eliminar usuario juan perez/i }));
    expect(onDelete).toHaveBeenCalledWith(mockUser);
  });

  it('muestra iniciales del usuario en el avatar', () => {
    render(
      <table><tbody>
        <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} />
      </tbody></table>
    );
    expect(screen.getByText('JP')).toBeInTheDocument();
  });

  it('renderiza version mobile cuando isMobile es true', () => {
    render(
      <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} isMobile />
    );
    expect(screen.getByText('Editar')).toBeInTheDocument();
    expect(screen.getByText('Eliminar')).toBeInTheDocument();
  });

  it('muestra badges de RUT y edad en version mobile', () => {
    const { container } = render(
      <UserRow user={mockUser} onEdit={vi.fn()} onDelete={vi.fn()} isMobile />
    );
    const badges = container.querySelectorAll('.rounded-lg.text-xs');
    expect(badges.length).toBe(2);
  });
});
