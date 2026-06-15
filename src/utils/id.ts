export const generateId = (prefix = "id"): string => {
  const random = Math.random().toString(36).substring(2, 11);
  const time = Date.now().toString(36);
  return `${prefix}_${time}_${random}`;
};

export const sanitizeFileName = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
