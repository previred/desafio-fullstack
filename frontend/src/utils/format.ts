export function formatRut(rut: number, dv: string): string {
  return `${rut.toLocaleString("es-CL")}-${dv}`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "-";
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}
