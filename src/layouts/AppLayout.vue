<template>
    <main class="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <section
            class="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8 lg:p-10"
        >
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <div class="absolute -left-20 top-[-5rem] h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl"></div>
                <div class="absolute bottom-[-6rem] right-[-4rem] h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"></div>
            </div>

            <div class="relative">
                <header class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div class="max-w-2xl">
                        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                            {{ t('app.badge') }}
                        </p>

                        <h1 class="mt-4 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
                            {{ t('app.title') }}
                        </h1>

                        <p class="mt-4 text-base leading-7 text-slate-300">
                            {{ t('app.subtitle') }}
                        </p>
                    </div>

                    <div class="w-full max-w-xs">
                        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                            {{ t('app.languageLabel') }}
                        </p>

                        <div class="grid grid-cols-2 rounded-full border border-white/10 bg-slate-950/60 p-1">
                            <button
                                type="button"
                                :class="[
                                    'rounded-full px-4 py-2 text-sm font-semibold transition',
                                    {
                                        'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20': locale === 'en-US',
                                        'text-slate-300 hover:text-white': locale !== 'en-US',
                                    },
                                ]"
                                @click="setLocale('en-US')"
                            >
                                {{ t('app.localeEn') }}
                            </button>

                            <button
                                type="button"
                                :class="[
                                    'rounded-full px-4 py-2 text-sm font-semibold transition',
                                    {
                                        'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20': locale === 'pt-BR',
                                        'text-slate-300 hover:text-white': locale !== 'pt-BR',
                                    },
                                ]"
                                @click="setLocale('pt-BR')"
                            >
                                {{ t('app.localePt') }}
                            </button>
                        </div>
                    </div>
                </header>

                <div class="mt-4">
                    <p class="max-w-2xl text-sm text-slate-400">
                        {{ t('app.description') }}
                    </p>
                </div>

                <div class="mt-8">
                    <slot />
                </div>
            </div>
        </section>
    </main>
</template>

<script setup>
import { watch } from 'vue';
import { locale, useLocale } from '../composables/useLocale';

const {
    setLocale,
    t,
} = useLocale();

watch(
    locale,
    () => {
        if (typeof document === 'undefined') {
            return;
        }

        document.title = t('app.title');
    },
    {
        immediate: true,
    },
);
</script>
