import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import VueDevTools from 'vite-plugin-vue-devtools';

/** @type {import('vite').UserConfig} */
export default defineConfig(({ command, mode, isSsrBuild, isPreview }) => {
    // Load env file based on `mode` in the current working directory.
    // Set the third parameter to '' to load all env regardless of the
    // `VITE_` prefix.
    const env = loadEnv(mode, process.cwd(), '');

    const isServe = command === 'serve';
    const isBuild = command === 'build';

    const launchEditor =
        env.VITE_VUE_DEVTOOLS_LAUNCH_EDITOR || env.VUE_DEVTOOLS_LAUNCH_EDITOR || env.LAUNCH_EDITOR || 'vscode';

    const openInEditorHost =
        env.VITE_VUE_DEVTOOLS_OPEN_IN_EDITOR_HOST ||
        env.VUE_DEVTOOLS_OPEN_IN_EDITOR_HOST ||
        env.OPEN_IN_EDITOR_HOST ||
        env.OPEN_IN_EDITOR_URL ||
        env.VITE_OPEN_IN_EDITOR_URL ||
        'http://localhost:3333';

    return {
        plugins: [
            tailwindcss(),
            vue(),
            VueDevTools({
                launchEditor,
                openInEditorHost,
            }),
        ],
        define: {
            // Provide an explicit app-level constant derived from an env var.
            __APP_ENV__: JSON.stringify(env.VITE_APP_ENV),
        },
        resolve: {
            alias: {
                // '@@': path.resolve(__dirname, './'), // Mapeia '@' para o diretório 'src'
                // '@': path.resolve(__dirname, './src'), // Mapeia '@' para o diretório 'src'
                // '@components': path.resolve(__dirname, './src/components'), // Alias para o diretório de componentes
                // '@utils': path.resolve(__dirname, './src/utils'), // Alias para o diretório de utilitários

                '@@': fileURLToPath(new URL('./', import.meta.url)),
                '@': fileURLToPath(new URL('./src', import.meta.url)),
                '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
                '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
                '@stores': fileURLToPath(new URL('./src/stores', import.meta.url)),
                '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
                // '@services': fileURLToPath(new URL('./src/services', import.meta.url)),
                // '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
                // '@types': fileURLToPath(new URL('./src/types', import.meta.url)),
                // '@composables': fileURLToPath(new URL('./src/composables', import.meta.url)),
            },
        },

        // Example: use an env var to set the dev server port conditionally.
        server: {
            port: Number(env.APP_PORT) ? Number(env.APP_PORT) : 5173,
            watch: {
                ignored: ['**/node_modules/**', '**/.git/**'],
            },
        },
    };
});
