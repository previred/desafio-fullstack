import type { User } from '../types';
import { formatRut } from './validateRut';
import { formatDate } from './formatDate';

export const exportUsersToCsv = (users: User[]): void => {
  const headers = ['Nombres', 'Apellidos', 'RUT', 'Fecha Nacimiento', 'Correo Electronico'];
  
  const rows = users.map(u => [
    u.nombres,
    u.apellidos,
    formatRut(u.rut, u.dv),
    formatDate(u.fechaNacimiento),
    u.correoElectronico
  ]);

  // unir headers + filas con comillas para evitar problemas con comas
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `usuarios_${new Date().toISOString().split('T')[0]}.csv`;
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
