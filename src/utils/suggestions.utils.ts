import { APP_CONFIG } from '@constant';

/**
 * Generates a random GitHub user ID
 */
export const getRandomSinceId = (
    max: number = APP_CONFIG.SUGGESTIONS_MAX_SINCE_ID,
): number => Math.floor(Math.random() * max);
