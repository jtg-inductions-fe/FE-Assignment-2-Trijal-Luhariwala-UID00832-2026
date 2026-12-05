export const SEARCH_RESULT = {
    USER: 'User',
    USERS: 'Users',
    MIN_LENGTH_TEXT: (min_length: number) =>
        `Type at least ${min_length} characters to search.`,
    USERNAME_NOT_FOUND: (query: string) => `No users found for ${query}`,
    NOT_FOUND_SUBTITLE: 'Try a different username.',
    PAGINATION_LABEL: 'Search results pagination',
} as const;

export const SEARCH_ARIA = {
    GITHUB_SEARCH: 'GitHub user search',
} as const;
