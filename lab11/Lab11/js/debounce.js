// Returns a function that runs callback only after delayMs without new calls.
// timerId lives in the closure, so all calls share one timer.
// Args keeps the parameter types of the callback.
export function debounce(callback, delayMs) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => callback(...args), delayMs);
    };
}
//# sourceMappingURL=debounce.js.map