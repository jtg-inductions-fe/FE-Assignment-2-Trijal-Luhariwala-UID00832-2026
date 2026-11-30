import { useState } from 'react';

import { type Location, Navigate, useLocation } from 'react-router-dom';

import { type LoginFieldErrors, LoginForm } from '@components';
import { ERROR_MESSAGES, LOGIN_ERROR_MESSAGES, ROUTES } from '@constant';
import { fetchAuthenticatedUser } from '@services';
import { setCredentials, useAppDispatch, useAuth } from '@store';

const MAX_USERNAME_LENGTH = 39;
const MIN_TOKEN_LENGTH = 20;

const validateForm = (username: string, token: string): LoginFieldErrors => {
    const errors: LoginFieldErrors = {};
    const trimmedUsername = username.trim();
    const trimmedToken = token.trim();

    if (!trimmedUsername) {
        errors.username = LOGIN_ERROR_MESSAGES.USERNAME_REQUIRED;
    } else if (trimmedUsername.length > MAX_USERNAME_LENGTH) {
        errors.username = LOGIN_ERROR_MESSAGES.USERNAME_TOO_LONG;
    }

    if (!trimmedToken) {
        errors.token = LOGIN_ERROR_MESSAGES.TOKEN_REQUIRED;
    } else if (trimmedToken.length < MIN_TOKEN_LENGTH) {
        errors.token = LOGIN_ERROR_MESSAGES.TOKEN_TOO_SHORT;
    }

    return errors;
};

/**
 * Container managing GitHub PAT validation and auth verification.
 */
export const LoginContainer = () => {
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { isAuthenticated } = useAuth();

    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
    const [error, setError] = useState<string | null>(null);

    const fromLocation = (location.state as { from?: Location } | null)?.from;
    const redirectTo = fromLocation
        ? `${fromLocation.pathname}${fromLocation.search}`
        : ROUTES.HOME;

    if (isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }

    const handleUsernameChange = (value: string) => {
        setUsername(value);
        if (fieldErrors.username) {
            setFieldErrors((prev) => ({ ...prev, username: undefined }));
        }
        if (error) {
            setError(null);
        }
    };

    const handleTokenChange = (value: string) => {
        setToken(value);
        if (fieldErrors.token) {
            setFieldErrors((prev) => ({ ...prev, token: undefined }));
        }
        if (error) {
            setError(null);
        }
    };

    const handleSubmit = async () => {
        const validationErrors = validateForm(username, token);

        if (Object.keys(validationErrors).length > 0) {
            setFieldErrors(validationErrors);
            setError(null);
            return;
        }

        const trimmedUsername = username.trim();
        const trimmedToken = token.trim();

        setIsLoading(true);
        setFieldErrors({});
        setError(null);

        try {
            const user = await fetchAuthenticatedUser(trimmedToken);

            if (user.login.toLowerCase() !== trimmedUsername.toLowerCase()) {
                setError(LOGIN_ERROR_MESSAGES.USERNAME_TOKEN_MISMATCH);
                return;
            }

            dispatch(setCredentials({ token: trimmedToken, user }));
        } catch (err) {
            setError(
                err instanceof Error ? err.message : ERROR_MESSAGES.GENERIC,
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <LoginForm
            username={username}
            token={token}
            isLoading={isLoading}
            error={error}
            fieldErrors={fieldErrors}
            onUsernameChange={handleUsernameChange}
            onTokenChange={handleTokenChange}
            onSubmit={() => {
                void handleSubmit();
            }}
        />
    );
};
