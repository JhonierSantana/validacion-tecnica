export const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replaceAll("%", "\uFF05")
    .replaceAll("_", "\uFF3F")
    .trim();
