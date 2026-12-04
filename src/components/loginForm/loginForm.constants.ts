export const GITHUB_TOKENS_URL = 'https://github.com/settings/tokens';

export const LOGIN_CARD = {
    TITLE: 'Sign in',
    DESCRIPTION:
        'Enter your GitHub username and Personal Access Token to login.',
    GENERATE_TOKEN: 'Generate Token',
    SIGNING_IN: 'Signing in...',
    SIGN_IN: 'Sign in',
    LABEL_USERNAME: 'GitHub Username',
    LABEL_TOKEN: 'Personal Access Token',
    PLACEHOLDER_USERNAME: 'octocat',
    PLACEHOLDER_TOKEN: 'ghp_xxxxxxxxxxxxxxxxxxxx',
} as const;

export const LOGIN_CARD_ARIA = {
    SHOW_TOKEN: 'Show token',
} as const;
