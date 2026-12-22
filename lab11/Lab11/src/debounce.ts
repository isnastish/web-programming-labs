// Returns a function that runs callback only after delayMs without new calls.
// timerId lives in the closure, so all calls share one timer.
// Args keeps the parameter types of the callback.
export function debounce<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delayMs: number,
): (...args: Args) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined;
  return (...args: Args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => callback(...args), delayMs);
  };
}
