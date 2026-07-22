import { describe, expect, it } from 'vitest';
import {
    LOCALE_STORAGE_KEY,
    getLocaleFromStorage,
    getMessage,
    normalizeLocale,
    saveLocaleToStorage,
} from './locale';

describe('locale helpers', () => {
    it('normalizes unsupported locales to the default locale', () => {
        expect(normalizeLocale('fr-FR')).toBe('en-US');
    });

    it('reads and writes locale values from storage', () => {
        const storage = new Map();
        const adapter = {
            getItem(key) {
                return storage.get(key) ?? null;
            },
            setItem(key, value) {
                storage.set(key, value);
            },
        };

        saveLocaleToStorage(adapter, 'pt-BR');
        expect(adapter.getItem(LOCALE_STORAGE_KEY)).toBe('pt-BR');
        expect(getLocaleFromStorage(adapter)).toBe('pt-BR');
    });

    it('returns translated strings by path', () => {
        expect(getMessage('pt-BR', 'search.action')).toBe('Buscar imagem');
    });
});
