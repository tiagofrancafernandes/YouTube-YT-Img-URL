<template>
    <Teleport to="body">
        <div
            v-if="open && src"
            class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md sm:p-8"
            @click.self="emit('close')"
        >
            <div class="relative flex w-full max-w-5xl flex-col items-center">
                <button
                    type="button"
                    class="absolute right-0 top-0 rounded-full bg-white/5 px-4 py-2 text-3xl leading-none text-slate-300 transition hover:bg-white/10 hover:text-white"
                    :aria-label="t('lightbox.close')"
                    @click="emit('close')"
                >
                    &times;
                </button>

                <img
                    :src="src"
                    :alt="t('lightbox.alt')"
                    class="max-h-[75vh] w-auto max-w-full rounded-[1.5rem] border border-white/10 object-contain shadow-2xl shadow-black/40"
                >

                <button
                    type="button"
                    class="mt-8 inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-8 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                    @click="emit('copy', src)"
                >
                    <svg
                        class="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                        ></path>
                    </svg>

                    {{ t('lightbox.copy') }}
                </button>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { useLocale } from '../../composables/useLocale';

defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    src: {
        type: String,
        default: '',
    },
});

const emit = defineEmits([
    'close',
    'copy',
]);

const { t } = useLocale();
</script>
