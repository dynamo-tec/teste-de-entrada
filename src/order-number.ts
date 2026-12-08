/** O número com que uma ordem de serviço aparece, por exemplo `OS-0042`. */
export function formatOrderNumber(sequence: number): string {
  return `OS-${String(sequence).padStart(4, "0")}`;
}
