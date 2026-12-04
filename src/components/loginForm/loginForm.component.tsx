import { type ChangeEvent, type FormEvent, useId, useState } from 'react';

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

import { GITHUB_TOKENS_URL, LOGIN_CARD } from './loginForm.constants';
import {
    CardHeader,
    FieldGroup,
    FieldHeader,
    LoginCard,
    LoginWrapper,
    StyledForm,
} from './loginForm.styles';
import type { LoginFieldProps, LoginFormProps } from './loginForm.types';

const LoginField = ({
    label,
    headerAction,
    type = 'text',
    value,
    onChange,
    placeholder,
    autoComplete,
    disabled = false,
    hasError = false,
    errorMessage,
    endAdornment,
}: LoginFieldProps) => {
    const id = useId();
    const inputId = `${id}-input`;
    const errorId = `${id}-error`;

    const labelElement = (
        <Typography
            component="label"
            htmlFor={inputId}
            variant="body2"
            fontWeight="fontWeightMedium"
        >
            {label}
        </Typography>
    );

    return (
        <FieldGroup>
            {headerAction ? (
                <FieldHeader>
                    {labelElement}
                    {headerAction}
                </FieldHeader>
            ) : (
                labelElement
            )}

            <OutlinedInput
                id={inputId}
                type={type}
                value={value}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    onChange(event.target.value)
                }
                placeholder={placeholder}
                autoComplete={autoComplete}
                disabled={disabled}
                error={Boolean(errorMessage || hasError)}
                fullWidth
                inputProps={{
                    'aria-describedby': errorMessage ? errorId : undefined,
                    spellCheck: false,
                }}
                endAdornment={endAdornment}
            />

            {errorMessage && (
                <Typography
                    id={errorId}
                    variant="caption"
                    color="error"
                    role="alert"
                >
                    {errorMessage}
                </Typography>
            )}
        </FieldGroup>
    );
};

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
                    <Typography variant="h2" component="h1">
                        {LOGIN_CARD.TITLE}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {LOGIN_CARD.DESCRIPTION}
                    </Typography>
                </CardHeader>

                {error && (
                    <Alert severity="error" variant="outlined">
                        {error}
                    </Alert>
                )}

                <StyledForm onSubmit={handleSubmit}>
                    <LoginField
                        label="GitHub Username"
                        type="text"
                        value={username}
                        onChange={onUsernameChange}
                        placeholder="octocat"
                        autoComplete="username"
                        disabled={isLoading}
                        hasError={Boolean(error)}
                        errorMessage={fieldErrors.username}
                    />

                    <LoginField
                        label="Personal Access Token"
                        headerAction={
                            <Link
                                href={GITHUB_TOKENS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="body2"
                                underline="hover"
                            >
                                {LOGIN_CARD.GENERATE_TOKEN}
                            </Link>
                        }
                        type={showToken ? 'text' : 'password'}
                        value={token}
                        onChange={onTokenChange}
                        placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                        autoComplete="off"
                        disabled={isLoading}
                        hasError={Boolean(error)}
                        errorMessage={fieldErrors.token}
                        endAdornment={
                            <InputAdornment position="end">
                                <IconButton
                                    onClick={() =>
                                        setShowToken((prev) => !prev)
                                    }
                                    aria-label="Show token"
                                    aria-pressed={showToken}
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
                        {isLoading ? LOGIN_CARD.SIGNING_IN : LOGIN_CARD.SIGN_IN}
                    </Button>
                </StyledForm>
            </LoginCard>
        </LoginWrapper>
    );
};
