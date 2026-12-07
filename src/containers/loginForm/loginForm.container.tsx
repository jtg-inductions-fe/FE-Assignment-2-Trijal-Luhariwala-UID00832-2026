import { useState } from 'react';

import { useForm } from 'react-hook-form';

import {
    type LoginFieldErrors,
    LoginForm,
    type LoginFormValues,
} from '@components';
import { ERROR_MESSAGES, LOGIN_ERROR_MESSAGES } from '@constant';
import { ApiError, fetchAuthenticatedUser } from '@services';
import { setCredentials, useAppDispatch } from '@store';

import { loginFormResolver } from './loginForm.utils';

/**
 * Container managing GitHub PAT authentication and storing credentials.
 */
export const LoginFormContainer = () => {
    /**
     * Dispatcher
     */
    const dispatch = useAppDispatch();
    const [submitError, setSubmitError] = useState<{
        message: string;
        isCredentialError: boolean;
    } | null>(null);
    const {
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        defaultValues: {
            username: '',
            token: '',
        },
        resolver: loginFormResolver,
        mode: 'onTouched',
    });

    const username = watch('username');
    const token = watch('token');

    const fieldErrors: LoginFieldErrors = {
        username: errors.username?.message,
        token: errors.token?.message,
    };

    /**
     * Handlers
     */
    const handleUsernameChange = (value: string) => {
        setValue('username', value, {
            shouldDirty: true,
            shouldValidate: Boolean(errors.username),
        });
        if (submitError) {
            setSubmitError(null);
        }
    };

    const handleTokenChange = (value: string) => {
        setValue('token', value, {
            shouldDirty: true,
            shouldValidate: Boolean(errors.token),
        });
        if (submitError) {
            setSubmitError(null);
        }
    };

    const onSubmit = async (values: LoginFormValues) => {
        const trimmedUsername = values.username.trim();
        const trimmedToken = values.token.trim();

        setSubmitError(null);

        try {
            const user = await fetchAuthenticatedUser(trimmedToken);

            if (user.login.toLowerCase() !== trimmedUsername.toLowerCase()) {
                setSubmitError({
                    message: LOGIN_ERROR_MESSAGES.USERNAME_TOKEN_MISMATCH,
                    isCredentialError: true,
                });
                return;
            }

            dispatch(setCredentials({ token: trimmedToken, user }));
        } catch (err) {
            const isApiError = err instanceof ApiError;

            setSubmitError({
                message: isApiError ? err.message : ERROR_MESSAGES.GENERIC,
                isCredentialError: isApiError && err.status === 401,
            });
        }
    };

    const handleFormSubmit = () => {
        void handleSubmit(onSubmit)();
    };

    return (
        <LoginForm
            username={username}
            token={token}
            isLoading={isSubmitting}
            error={submitError?.message ?? null}
            hasCredentialError={submitError?.isCredentialError ?? false}
            fieldErrors={fieldErrors}
            onUsernameChange={handleUsernameChange}
            onTokenChange={handleTokenChange}
            onSubmit={handleFormSubmit}
        />
    );
};
