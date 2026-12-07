import { ERROR_MESSAGES } from '@constant';

export class ApiError extends Error {
    readonly status: number | null;

    constructor(message: string, status: number | null = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

/**
 * Extracts a user-facing error message from an unknown thrown value and the ApiError, falling back to the generic error message.
 * @param err - The error value
 * @returns A displayable error message
 */
export const getErrorMessage = (err: unknown): string =>
    err instanceof ApiError ? err.message : ERROR_MESSAGES.GENERIC;
