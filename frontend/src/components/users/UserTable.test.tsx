import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { UserTable } from './UserTable';
import type { User } from '../../types';

const mockUsers: User[] = [
  {
    id: 1,
    nombres: 'Juan',
    apellidos: 'Perez',
    rut: 12345678,
    dv: '5',
    fechaNacimiento: '1990-05-15',
    correoElectronico: 'juan@empresa.com',
    contrasena: 'Password123'
  },
  {
    id: 2,
    nombres: 'Maria',
    apellidos: 'Lopez',
    rut: 87654321,
    dv: '2',
    fechaNacimiento: '1985-10-20',
    correoElectronico: 'maria@empresa.com',
    contrasena: 'Secure456'
  }
];

describe('UserTable', () => {
  it('muestra mensaje cuando no hay usuarios', () => {
    render(<UserTable users={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Sin usuarios')).toBeInTheDocument();
    expect(screen.getByText(/No hay usuarios registrados/)).toBeInTheDocument();
  });

  it('renderiza encabezados de la tabla', () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Usuario')).toBeInTheDocument();
    expect(screen.getByText('RUT')).toBeInTheDocument();
    expect(screen.getByText('Correo')).toBeInTheDocument();
    expect(screen.getByText('Acciones')).toBeInTheDocument();
  });

  it('renderiza todos los usuarios', () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getAllByText('Juan Perez').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Maria Lopez').length).toBeGreaterThan(0);
  });

  it('muestra el RUT de cada usuario', () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getAllByText('12.345.678-5').length).toBeGreaterThan(0);
    expect(screen.getAllByText('87.654.321-2').length).toBeGreaterThan(0);
  });

  it('muestra los correos de cada usuario', () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getAllByText('juan@empresa.com').length).toBeGreaterThan(0);
    expect(screen.getAllByText('maria@empresa.com').length).toBeGreaterThan(0);
  });

  it('renderiza un UserRow por cada usuario', () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(3);
  });
});
