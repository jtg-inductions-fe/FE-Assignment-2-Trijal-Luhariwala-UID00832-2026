/**
 * General behavior limits and defaults for the app.
 * @constant
 */
export const APP_CONFIG = {
    APP_NAME: 'GitHub Explorer',
    DEFAULT_API_URL: 'https://api.github.com',
    DEFAULT_TIMEOUT_MS: 10000,
    SEARCH_RESULTS_PER_PAGE: 10,
    SEARCH_DEBOUNCE_MS: 500,
    SEARCH_MAX_RESULTS: 1000,
    SEARCH_MIN_LENGTH: 2,
    SUGGESTIONS_BATCH: 50,
    SUGGESTIONS_VISIBLE: 3,
    SUGGESTIONS_STORE_THRESHOLD: 2,
    SUGGESTIONS_MAX_SINCE_ID: 50_000_000,
} as const;
