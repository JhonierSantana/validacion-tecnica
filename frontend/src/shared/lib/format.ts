const cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});
const thousands = new Intl.NumberFormat('es-CO');

export const formatCOP = (value: number) => cop.format(value);

export const formatThousands = (value: number) => thousands.format(value);
