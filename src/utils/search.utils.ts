import { APP_CONFIG } from '@constant';

const MAX_SEARCH_PAGE = Math.ceil(
    APP_CONFIG.SEARCH_MAX_RESULTS / APP_CONFIG.SEARCH_RESULTS_PER_PAGE,
);

/**
 * Parses a URL page query parameter into a valid, bounded page number.
 * @param value - Raw page number query in URL.
 * @returns A positive integer between 1 and the max page limit.
 */
export const parsePageParam = (value: string | null): number => {
    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed < 1) {
        return 1;
    }

    return Math.min(parsed, MAX_SEARCH_PAGE);
};

/**
 * Strips GitHub search string while preserving valid username.
 */
export const cleanUsernameQuery = (query: string): string =>
    query
        .replace(/[:"]/g, ' ')
        .replace(/(^|\s)-+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
