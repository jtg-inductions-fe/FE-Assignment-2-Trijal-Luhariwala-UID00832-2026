import { type FormEvent, useState } from 'react';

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
    Typography,
} from '@mui/material';

import { LoginField } from './LoginField.component';
import {
    GITHUB_TOKENS_URL,
    LOGIN_CARD,
    LOGIN_CARD_ARIA,
} from './LoginForm.constants';
import {
    CardHeader,
    FormFields,
    LoginCard,
    LoginWrapper,
    StyledForm,
} from './LoginForm.styles';
import type { LoginFormProps } from './LoginForm.types';

/**
 * UI for login form for authenticating with username and PAT.
 */
export const LoginForm = ({
    username,
    token,
    isLoading,
    error,
    fieldErrors,
    hasCredentialError,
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
        <LoginWrapper aria-labelledby="h1">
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
                    <FormFields>
                        <LoginField
                            label={LOGIN_CARD.LABEL_USERNAME}
                            type="text"
                            value={username}
                            onChange={onUsernameChange}
                            placeholder={LOGIN_CARD.PLACEHOLDER_USERNAME}
                            autoComplete="username"
                            disabled={isLoading}
                            hasError={hasCredentialError}
                            errorMessage={fieldErrors.username}
                        />

                        <LoginField
                            label={LOGIN_CARD.LABEL_TOKEN}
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
                            placeholder={LOGIN_CARD.PLACEHOLDER_TOKEN}
                            autoComplete="off"
                            disabled={isLoading}
                            hasError={hasCredentialError}
                            errorMessage={fieldErrors.token}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() =>
                                            setShowToken((prev) => !prev)
                                        }
                                        aria-label={LOGIN_CARD_ARIA.SHOW_TOKEN}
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
                    </FormFields>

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
