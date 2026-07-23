import { createRouter, createWebHistory } from 'vue-router';
import { locale } from '../composables/useLocale';
import { getMessage } from '../utils/locale';
import HomeView from '../views/HomeView.vue';

const defaultTitle = 'YouTube Thumbnail Fetcher';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
            meta: {
                title: defaultTitle,
            },
        },
        {
            path: '/:videoId([a-zA-Z0-9_-]{11})',
            name: 'video',
            component: HomeView,
            meta: {
                title: defaultTitle,
            },
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: {
                name: 'home',
            },
        },
    ],
    scrollBehavior() {
        return {
            top: 0,
        };
    },
});

router.afterEach((to) => {
    if (typeof document === 'undefined') {
        return;
    }

    if (typeof to.meta.title === 'string') {
        document.title = getMessage(locale.value, 'app.title');
        return;
    }

    document.title = getMessage(locale.value, 'app.title');
});

export default router;
