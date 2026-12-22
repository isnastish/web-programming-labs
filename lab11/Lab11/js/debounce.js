// Returns a function that runs callback only after delayMs without new calls.
// timerId lives in the closure, so all calls share one timer.
export function debounce(callback, delayMs) {
    let timerId = null;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => callback(...args), delayMs);
    };
}
//# sourceMappingURL=debounce.js.map