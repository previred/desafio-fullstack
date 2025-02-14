export function formatDate(date: string): string {
  return date.split("T")[0]; // Extrae solo YYYY-MM-DD
}

export function formatFullName(user: { nombres: string; apellidos: string }): string {
  return `${user.nombres} ${user.apellidos}`;
}

export function formatRut(rut: number, dv: string): string {
  return `${rut}-${dv}`;
}