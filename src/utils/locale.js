import { DEFAULT_LOCALE, SUPPORTED_LOCALES, messages } from '../locales/messages';

export const LOCALE_STORAGE_KEY = 'fetch-yt-img-url.locale';

export function normalizeLocale(value) {
    if (typeof value !== 'string') {
        return DEFAULT_LOCALE;
    }

    return SUPPORTED_LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}

export function getLocaleFromStorage(storage) {
    if (!storage) {
        return DEFAULT_LOCALE;
    }

    return normalizeLocale(storage.getItem(LOCALE_STORAGE_KEY));
}

export function saveLocaleToStorage(storage, locale) {
    if (!storage) {
        return;
    }

    storage.setItem(LOCALE_STORAGE_KEY, normalizeLocale(locale));
}

export function getMessage(locale, path) {
    const normalizedLocale = normalizeLocale(locale);
    const segments = String(path).split('.');
    let current = messages[normalizedLocale];

    for (const segment of segments) {
        if (!current || typeof current !== 'object') {
            return path;
        }

        current = current[segment];
    }

    if (typeof current !== 'string') {
        return path;
    }

    return current;
}
