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
};

export const LOGIN_CARD_ARIA = {
    SHOW_TOKEN: 'Show token',
};

export const MAX_USERNAME_LENGTH = 39;

/**
 * Shape check for classic ghp_ and fine-grained github_pat_ Github PAT
 */
export const GITHUB_PAT_PATTERN =
    /^(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})$/;
