import { lazy } from 'react';

type PagesModule = typeof import('@pages');

export const lazyPage = <K extends keyof PagesModule>(name: K) =>
    lazy(() =>
        import('@pages').then((module) => ({
            default: module[name],
        })),
    );
