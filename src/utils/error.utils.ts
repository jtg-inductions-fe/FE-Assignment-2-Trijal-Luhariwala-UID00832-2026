import { ERROR_MESSAGES } from '@constant';
import { ApiError } from '@services';

export const getError = (err: unknown): string =>
    err instanceof ApiError ? err.message : ERROR_MESSAGES.GENERIC;
