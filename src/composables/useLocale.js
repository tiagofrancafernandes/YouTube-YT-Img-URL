import { computed, ref, watch } from 'vue';
import { DEFAULT_LOCALE } from '../locales/messages';
import {
    getLocaleFromStorage,
    getMessage,
    saveLocaleToStorage,
} from '../utils/locale';

const storage = typeof window !== 'undefined' ? window.localStorage : null;
export const locale = ref(getLocaleFromStorage(storage));

watch(
    locale,
    (value) => {
        saveLocaleToStorage(storage, value);

        if (typeof document !== 'undefined') {
            document.documentElement.lang = value;
        }
    },
    {
        immediate: true,
    },
);

export function useLocale() {
    const isPortuguese = computed(() => locale.value === 'pt-BR');
    const switchLabel = computed(() => (locale.value === 'en-US' ? 'PT-BR' : 'EN-US'));

    const toggleLocale = () => {
        locale.value = locale.value === 'en-US' ? 'pt-BR' : 'en-US';
    };

    const setLocale = (value) => {
        locale.value = value === 'pt-BR' ? 'pt-BR' : DEFAULT_LOCALE;
    };

    const t = (path) => getMessage(locale.value, path);

    return {
        locale,
        isPortuguese,
        setLocale,
        switchLabel,
        t,
        toggleLocale,
    };
}
