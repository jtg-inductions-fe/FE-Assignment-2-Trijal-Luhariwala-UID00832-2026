export const MAX_USERNAME_LENGTH = 39;

/**
 * Shape check for classic ghp_ and fine-grained github_pat_ Github PAT
 */
export const GITHUB_PAT_PATTERN =
    /^(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})$/;
