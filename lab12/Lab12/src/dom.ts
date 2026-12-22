// Finds a required element and checks its class while the page is running.
// instanceof is false for null too, so one check covers both cases.
export function requireElement<T extends Element>(
  selector: string,
  type: new () => T,
  root: ParentNode = document,
): T {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`Не знайдено елемент ${selector} потрібного типу`);
  }
  return element;
}
