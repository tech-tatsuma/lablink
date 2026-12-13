// アプリ全体で使える軽量トースト通知
const listeners = new Set();
let seq = 0;

export function toast(message, type = "info") {
    const item = { id: ++seq, message, type };
    listeners.forEach((listener) => listener(item));
}

export function subscribeToast(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
