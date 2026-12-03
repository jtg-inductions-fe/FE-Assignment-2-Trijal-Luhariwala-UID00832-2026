/**
 * General behavior limits and defaults for the app.
 * @constant
 */
export const APP_CONFIG = {
    APP_NAME: 'GitHub Explorer',
    DEFAULT_API_URL: 'https://api.github.com',
    DEFAULT_TIMEOUT_MS: 10000,
    SEARCH_RESULTS_PER_PAGE: 10,
    SUGGESTIONS_LIMIT: 8,
    SEARCH_DEBOUNCE_MS: 500,
    SEARCH_MAX_RESULTS: 1000,
    SEARCH_MIN_LENGTH: 2,
} as const;
