import { type ChangeEvent, type FormEvent, useState } from 'react';

import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import {
    Alert,
    Button,
    CircularProgress,
    IconButton,
    InputAdornment,
    Link,
    OutlinedInput,
    Typography,
} from '@mui/material';

import {
    CardHeader,
    FieldGroup,
    FieldHeader,
    LoginCard,
    LoginWrapper,
    StyledForm,
} from './loginForm.styles';

const USERNAME_INPUT_ID = 'github-username-input';
const USERNAME_ERROR_ID = 'github-username-error';
const TOKEN_INPUT_ID = 'github-pat-input';
const TOKEN_ERROR_ID = 'github-pat-error';
const GITHUB_TOKENS_URL = 'https://github.com/settings/tokens';

/**
 * Validation errors for loginForm fields.
 */
export interface LoginFieldErrors {
    username?: string;
    token?: string;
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
}

/**
 * UI for login form for authenticating with username and PAT.
 */
export const LoginForm = ({
    username,
    token,
    isLoading,
    error,
    fieldErrors,
    onUsernameChange,
    onTokenChange,
    onSubmit,
}: LoginFormProps) => {
    const [showToken, setShowToken] = useState(false);

    const handleUsernameChange = (event: ChangeEvent<HTMLInputElement>) => {
        onUsernameChange(event.target.value);
    };

    const handleTokenChange = (event: ChangeEvent<HTMLInputElement>) => {
        onTokenChange(event.target.value);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!isLoading) {
            onSubmit();
        }
    };

    return (
        <LoginWrapper aria-label="Sign in">
            <LoginCard variant="outlined">
                <CardHeader>
                    <GitHubIcon fontSize="large" aria-hidden="true" />
                    <Typography variant="h2">Sign in</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Enter your GitHub username and Personal Access Token to
                        login.
                    </Typography>
                </CardHeader>

                {error && (
                    <Alert severity="error" variant="outlined">
                        {error}
                    </Alert>
                )}

                <StyledForm onSubmit={handleSubmit}>
                    <FieldGroup>
                        <Typography
                            component="label"
                            htmlFor={USERNAME_INPUT_ID}
                            variant="body2"
                            fontWeight={500}
                        >
                            GitHub Username
                        </Typography>

                        <OutlinedInput
                            id={USERNAME_INPUT_ID}
                            type="text"
                            value={username}
                            onChange={handleUsernameChange}
                            placeholder="octocat"
                            autoComplete="username"
                            disabled={isLoading}
                            error={Boolean(fieldErrors.username || error)}
                            fullWidth
                            inputProps={{
                                'aria-describedby': fieldErrors.username
                                    ? USERNAME_ERROR_ID
                                    : undefined,
                                spellCheck: false,
                            }}
                        />

                        {fieldErrors.username && (
                            <Typography
                                id={USERNAME_ERROR_ID}
                                variant="caption"
                                color="error"
                                role="alert"
                            >
                                {fieldErrors.username}
                            </Typography>
                        )}
                    </FieldGroup>

                    <FieldGroup>
                        <FieldHeader>
                            <Typography
                                component="label"
                                htmlFor={TOKEN_INPUT_ID}
                                variant="body2"
                                fontWeight={500}
                            >
                                Personal Access Token
                            </Typography>
                            <Link
                                href={GITHUB_TOKENS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="body2"
                                underline="hover"
                            >
                                Generate token
                            </Link>
                        </FieldHeader>

                        <OutlinedInput
                            id={TOKEN_INPUT_ID}
                            type={showToken ? 'text' : 'password'}
                            value={token}
                            onChange={handleTokenChange}
                            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                            autoComplete="off"
                            disabled={isLoading}
                            error={Boolean(fieldErrors.token || error)}
                            fullWidth
                            inputProps={{
                                'aria-describedby': fieldErrors.token
                                    ? TOKEN_ERROR_ID
                                    : undefined,
                                spellCheck: false,
                            }}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() =>
                                            setShowToken((prev) => !prev)
                                        }
                                        aria-label={
                                            showToken
                                                ? 'Hide token'
                                                : 'Show token'
                                        }
                                        edge="end"
                                        size="small"
                                        disabled={isLoading}
                                    >
                                        {showToken ? (
                                            <VisibilityOffOutlinedIcon fontSize="small" />
                                        ) : (
                                            <VisibilityOutlinedIcon fontSize="small" />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />

                        {fieldErrors.token && (
                            <Typography
                                id={TOKEN_ERROR_ID}
                                variant="caption"
                                color="error"
                                role="alert"
                            >
                                {fieldErrors.token}
                            </Typography>
                        )}
                    </FieldGroup>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        disabled={isLoading}
                        startIcon={
                            isLoading ? (
                                <CircularProgress size="1em" color="inherit" />
                            ) : undefined
                        }
                    >
                        {isLoading ? 'Signing in...' : 'Sign in'}
                    </Button>
                </StyledForm>
            </LoginCard>
        </LoginWrapper>
    );
};
