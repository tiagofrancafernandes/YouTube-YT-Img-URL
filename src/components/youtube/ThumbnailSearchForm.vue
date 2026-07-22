<template>
    <section
        class="rounded-3xl border border-white/10 bg-slate-950/40 p-4 shadow-lg shadow-slate-950/20 sm:p-5"
    >
        <div class="flex flex-col gap-3 sm:flex-row">
            <label
                class="sr-only"
                for="youtube-input"
            >
                {{ t('search.label') }}
            </label>

            <input
                id="youtube-input"
                :value="modelValue"
                type="text"
                :placeholder="t('search.placeholder')"
                class="min-h-12 flex-1 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 shadow-inner outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/30"
                @input="onInput"
                @keyup.enter="emit('search')"
            >

            <button
                type="button"
                class="inline-flex min-h-12 items-center justify-center rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                @click="emit('search')"
            >
                {{ t('search.action') }}
            </button>
        </div>

        <p class="mt-3 text-sm text-slate-400">
            {{ t('search.helper') }}
        </p>
    </section>
</template>

<script setup>
import { useLocale } from '../../composables/useLocale';

defineProps({
    modelValue: {
        type: String,
        default: '',
    },
});

const emit = defineEmits([
    'update:modelValue',
    'search',
]);

const { t } = useLocale();

const onInput = (event) => {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';

    emit('update:modelValue', value);
};
</script>
