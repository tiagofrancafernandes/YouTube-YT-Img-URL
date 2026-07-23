<template>
    <section class="rounded-3xl border border-white/10 bg-slate-950/40 p-4 shadow-lg shadow-slate-950/20 sm:p-5">
        <div class="flex flex-col gap-3 lg:flex-row">
            <label class="sr-only" for="youtube-input">
                {{ t('search.label') }}
            </label>

            <div class="flex flex-1 flex-col gap-3 sm:flex-row">
                <input
                    id="youtube-input"
                    :value="modelValue"
                    type="text"
                    :placeholder="t('search.placeholder')"
                    class="min-h-12 flex-1 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 shadow-inner outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/30"
                    @input="onInput"
                    @keyup.enter="emit('search')"
                />

                <button
                    type="button"
                    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-slate-100 transition hover:bg-white/10"
                    @click="pasteFromClipboard"
                >
                    <Icon
                        icon="mdi:content-paste"
                        class="h-5 w-5 text-cyan-300"
                    />

                    {{ t('search.paste') }}
                </button>

                <button
                    type="button"
                    class="inline-flex min-h-12 items-center justify-center rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                    @click="emit('search')"
                >
                    {{ t('search.action') }}
                </button>
            </div>
        </div>

        <p class="mt-3 text-sm text-slate-400">
            {{ t('search.helper') }}
        </p>
    </section>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import { nextTick } from 'vue';
import { useLocale } from '../../composables/useLocale';
import { toast } from 'vue3-toastify';

defineProps({
    modelValue: {
        type: String,
        default: '',
    },
});

const emit = defineEmits(['update:modelValue', 'search']);

const { t } = useLocale();

const onInput = (event) => {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';

    emit('update:modelValue', value);
};

const pasteFromClipboard = async () => {
    if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
        toast.error(t('notifications.clipboardUnsupported'));
        return;
    }

    try {
        const text = (await navigator.clipboard.readText()).trim();

        if (!text.length) {
            toast.warning(t('notifications.emptyClipboard'));
            return;
        }

        emit('update:modelValue', text);
        await nextTick();
        toast.success(t('notifications.pasted'));
        emit('search');
    } catch (error) {
        toast.error(t('notifications.pasteFailed'));
    }
};
</script>
