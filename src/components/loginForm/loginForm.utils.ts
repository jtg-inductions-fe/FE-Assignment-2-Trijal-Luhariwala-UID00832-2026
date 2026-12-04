import type { FieldErrors, Resolver } from 'react-hook-form';

import { LOGIN_ERROR_MESSAGES } from '@constant';

import type { LoginFieldErrors, LoginFormValues } from './loginForm.types';

export const MAX_USERNAME_LENGTH = 39;

/**
 * Shape check for classic ghp_ and fine-grained github_pat_ Github PAT
 */
export const GITHUB_PAT_PATTERN =
    /^(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})$/;

/**
 * Validates login form values and returns field-level error messages.
 * @param values - Raw username and PAT values.
 */
export const validateLoginForm = (
    values: LoginFormValues,
): LoginFieldErrors => {
    const errors: LoginFieldErrors = {};
    const trimmedUsername = values.username.trim();
    const trimmedToken = values.token.trim();

    if (!trimmedUsername) {
        errors.username = LOGIN_ERROR_MESSAGES.USERNAME_REQUIRED;
    } else if (trimmedUsername.length > MAX_USERNAME_LENGTH) {
        errors.username = LOGIN_ERROR_MESSAGES.USERNAME_TOO_LONG;
    }

    if (!trimmedToken) {
        errors.token = LOGIN_ERROR_MESSAGES.TOKEN_REQUIRED;
    } else if (!GITHUB_PAT_PATTERN.test(trimmedToken)) {
        errors.token = LOGIN_ERROR_MESSAGES.TOKEN_INVALID_FORMAT;
    }

    return errors;
};

/**
 * React Hook Form resolver
 */
export const loginFormResolver: Resolver<LoginFormValues> = (values) => {
    const { username, token } = validateLoginForm(values);
    const errors: FieldErrors<LoginFormValues> = {};

    if (username) {
        errors.username = { type: 'validation', message: username };
    }

    if (token) {
        errors.token = { type: 'validation', message: token };
    }

    return {
        values: !username && !token ? values : {},
        errors,
    };
};
