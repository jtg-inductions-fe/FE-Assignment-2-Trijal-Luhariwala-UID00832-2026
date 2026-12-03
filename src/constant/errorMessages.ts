/**
 * Standardized error messages displayed in the UI.
 * @constant
 */
export const ERROR_MESSAGES = {
    INVALID_PAT:
        'Invalid Personal Access Token. Please check your token and try again.',
    USERNAME_MISMATCH:
        'The entered username does not match this Personal Access Token.',
    USER_NOT_FOUND: 'No GitHub user found matching that username.',
    RATE_LIMIT:
        'GitHub API rate limit exceeded. Log in with a PAT or try again later.',
    NETWORK_ERROR: 'Network error. Please check your connection and try again.',
    GENERIC: 'Something went wrong. Please try again.',
    FORBIDDEN: 'Access forbidden. Check your token permissions and try again.',
    VALIDATION_ERROR:
        'Invalid search query or request parameters. Please refine your input.',
} as const;
