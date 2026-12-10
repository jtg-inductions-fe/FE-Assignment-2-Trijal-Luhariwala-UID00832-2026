import { type ChangeEvent, useId } from 'react';

import { OutlinedInput, Typography } from '@mui/material';

import { FieldGroup, FieldHeader } from './LoginForm.styles';
import type { LoginFieldProps } from './LoginForm.types';

export const LoginField = ({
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
