import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default defineConfig((configEnv) =>
    mergeConfig(
        viteConfig(configEnv),
        defineConfig({
            test: {
                environment: 'happy-dom',
                globals: true,
                include: ['tests/**/*.test.{ts,tsx}'],
                clearMocks: true,
            },
        }),
    ),
);
