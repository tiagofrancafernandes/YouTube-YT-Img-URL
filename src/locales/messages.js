export const SUPPORTED_LOCALES = ['en-US', 'pt-BR'];

export const defaultTitle = {
    'en-US': 'YouTube Thumbnail Fetcher',
    'pt-BR': 'Extrator de Miniatura YouTube',
};

export const DEFAULT_LOCALE = 'en-US';

export const messages = {
    'en-US': {
        app: {
            title: defaultTitle['en-US'],
            badge: 'YouTube Thumbnail Utility',
            subtitle: 'Fetch the max resolution thumbnail from any YouTube URL or video ID.',
            description:
                'Paste a YouTube link or the 11-character video ID, inspect the highest resolution thumbnail, copy the final image URL, and open a lightbox preview.',
            languageLabel: 'Language',
            localeEn: 'English',
            localePt: 'Português',
        },
        search: {
            label: 'YouTube URL or ID',
            placeholder: 'e.g. https://www.youtube.com/watch?v=Zyap3-fvhYo',
            paste: 'Paste',
            action: 'Fetch Image',
            helper: 'Paste a YouTube URL or the 11-character video ID.',
        },
        preview: {
            loading: 'Loading thumbnail...',
            hint: 'Click to enlarge',
            empty: 'The preview will appear here after a successful fetch.',
        },
        urlCard: {
            title: 'Thumbnail URL',
            copy: 'Copy to Clipboard',
        },
        lightbox: {
            alt: 'Full Resolution Thumbnail',
            copy: 'Copy Image URL',
            close: 'Close preview',
        },
        notifications: {
            invalidInput: 'Please enter a valid YouTube URL or ID.',
            noThumbnail: 'Max resolution thumbnail not found or does not exist for this video.',
            clipboardUnsupported: 'Clipboard API not supported in this browser.',
            emptyClipboard: 'No text found in the clipboard.',
            copied: 'URL copied to clipboard successfully!',
            pasted: 'Text pasted from clipboard.',
            pasteFailed: 'Failed to read from clipboard.',
            copyFailed: 'Failed to copy to clipboard.',
        },
    },
    'pt-BR': {
        app: {
            title: defaultTitle['pt-BR'],
            badge: 'Utilitário de Miniaturas do YouTube',
            subtitle: 'Extraia a miniatura em maior resolução de qualquer URL ou ID do YouTube.',
            description:
                'Cole um link do YouTube ou o ID de 11 caracteres, veja a miniatura em alta resolução, copie a URL final da imagem e abra uma prévia ampliada.',
            languageLabel: 'Idioma',
            localeEn: 'English',
            localePt: 'Português',
        },
        search: {
            label: 'URL ou ID do YouTube',
            placeholder: 'ex.: https://www.youtube.com/watch?v=Zyap3-fvhYo',
            paste: 'Colar',
            action: 'Buscar imagem',
            helper: 'Cole uma URL do YouTube ou o ID de 11 caracteres.',
        },
        preview: {
            loading: 'Carregando miniatura...',
            hint: 'Clique para ampliar',
            empty: 'A prévia aparecerá aqui após uma busca bem-sucedida.',
        },
        urlCard: {
            title: 'URL da miniatura',
            copy: 'Copiar para a área de transferência',
        },
        lightbox: {
            alt: 'Miniatura em resolução máxima',
            copy: 'Copiar URL da imagem',
            close: 'Fechar prévia',
        },
        notifications: {
            invalidInput: 'Informe uma URL ou ID válido do YouTube.',
            noThumbnail: 'A miniatura em resolução máxima não foi encontrada para este vídeo.',
            clipboardUnsupported: 'A API de área de transferência não é suportada neste navegador.',
            emptyClipboard: 'Não há texto na área de transferência.',
            copied: 'URL copiada com sucesso!',
            pasted: 'Texto colado da área de transferência.',
            pasteFailed: 'Falha ao ler a área de transferência.',
            copyFailed: 'Falha ao copiar para a área de transferência.',
        },
    },
};
