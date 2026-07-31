export const LOCALE_STORAGE_KEY = "aurea-locale";
export const LOCALE_REDIRECT_FLAG = "aurea-locale-redirect-checked";

export function rememberLocale(locale: string) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // localStorage puede no estar disponible (modo privado, cuotas, etc.)
  }
}

export function getRememberedLocale(): string | null {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}
