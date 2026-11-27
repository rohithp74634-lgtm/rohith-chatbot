const STORAGE_KEY = "rohith-chatbot-conversations";
const THEME_KEY = "rohith-chatbot-theme";

export function loadConversations(fallback) {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function saveConversations(conversations) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    // Storage can be unavailable in private browser modes.
  }
}

export function loadTheme(fallback = "dark") {
  try {
    return localStorage.getItem(THEME_KEY) || fallback;
  } catch {
    return fallback;
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be unavailable in private browser modes.
  }
}