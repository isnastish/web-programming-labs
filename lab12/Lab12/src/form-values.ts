// Reads values from FormData and the address. Both classes also exist
// in Node.js, so these functions are checked without a browser.

// String(data.get(name)) would turn a missing field into 'null'
export function readText(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}

// An empty file field gives a File of zero size
export function readFile(data: FormData, name: string): File | null {
  const value = data.get(name);
  return value instanceof File && value.size > 0 ? value : null;
}

// Number('') is 0, so an empty field has to be handled separately
export function parseOptionalNumber(text: string): number | null {
  const number = Number(text);
  return text.trim() === '' || !Number.isFinite(number) ? null : number;
}

// null: the address has no id
export function readItemId(search: string): string | null {
  return new URLSearchParams(search).get('id');
}
