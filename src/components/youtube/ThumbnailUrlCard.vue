<template>
    <section
        v-if="src && !loading"
        class="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20"
    >
        <div class="flex flex-1 flex-col gap-1">
            <label
                class="mb-2 block text-sm font-semibold text-slate-200"
                for="thumbnail-url"
            >
                {{ t('urlCard.title') }}
            </label>

            <textarea
                id="thumbnail-url"
                readonly
                :value="src"
                class="min-h-24 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm text-slate-300 outline-none"
            ></textarea>
        </div>
        <div class="flex flex-col justify-center">
            <button
                type="button"
                class="inline-flex min-h-11 w-full items-center justify-center rounded-2xl bg-slate-100 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-white sm:w-auto"
                @click="emitCopy"
            >
                {{ t('urlCard.copy') }}
            </button>
        </div>
    </section>
</template>

<script setup>
import { useLocale } from '../../composables/useLocale';

const props = defineProps({
    loading: {
        type: Boolean,
        default: false,
    },
    src: {
        type: String,
        default: '',
    },
});

const emit = defineEmits(['copy']);

const emitCopy = () => {
    const src = String(props.src || '').trim();

    if (!src.length) {
        return;
    }

    emit('copy', src);
};

const { t } = useLocale();
</script>
