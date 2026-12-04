import type { ReactNode } from 'react';

/**
 * Validation errors for loginForm fields.
 */
export interface LoginFieldErrors {
    username?: string;
    token?: string;
}

/**
 * Values required in loginForm fields.
 */
export interface LoginFormValues {
    username: string;
    token: string;
}

/**
 * Props for the loginForm component.
 */
export interface LoginFormProps {
    username: string;
    token: string;
    isLoading: boolean;
    error: string | null;
    fieldErrors: LoginFieldErrors;
    onUsernameChange: (value: string) => void;
    onTokenChange: (value: string) => void;
    onSubmit: () => void;
    hasCredentialError?: boolean;
}

export interface LoginFieldProps {
    label: string;
    headerAction?: ReactNode;
    type?: 'text' | 'password';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    autoComplete?: string;
    disabled?: boolean;
    hasError?: boolean;
    errorMessage?: string;
    endAdornment?: ReactNode;
}
