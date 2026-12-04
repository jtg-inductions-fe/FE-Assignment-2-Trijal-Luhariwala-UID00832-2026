/**
 * Standardized error messages displayed in the UI.
 * @constant
 */
export const ERROR_MESSAGES = {
    INVALID_PAT:
        'Invalid Personal Access Token. Please check your token and try again.',
    USER_NOT_FOUND: 'No GitHub user found matching that username.',
    RATE_LIMIT:
        'GitHub API rate limit exceeded. Log in with a PAT or try again later.',
    NETWORK_ERROR: 'Network error. Please check your connection and try again.',
    GENERIC: 'Something went wrong. Please try again.',
    FORBIDDEN: 'Access forbidden. Check your token permissions and try again.',
    VALIDATION_ERROR:
        'Invalid search query or request parameters. Please refine your input.',
} as const;

/**
 * Error messages displayed for login form credential errors.
 * @constant
 */
export const LOGIN_ERROR_MESSAGES = {
    TOKEN_REQUIRED: 'Personal Access Token is required.',
    TOKEN_INVALID_FORMAT: 'Token cannot contain spaces.',
    USERNAME_REQUIRED: 'GitHub username is required.',
    USERNAME_TOO_LONG: 'Username must not exceed 39 characters.',
    USERNAME_TOKEN_MISMATCH:
        'The Personal Access Token does not belong to this username.',
};
