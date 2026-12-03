import { Link as RouterLink } from 'react-router-dom';

import { Button, Typography } from '@mui/material';

import { ROUTES } from '@constant';

import { DescriptionText, NotFoundCard } from './notFoundState.styles';

/**
 * Props for the not found component.
 */
export interface NotFoundStateProps {
    title: string;
    description?: string;
    actionLabel?: string;
    actionTo?: string;
}

/**
 * Reusable card shown when a requested resource cannot be found.
 */
export const NotFoundState = ({
    title,
    description,
    actionLabel = 'Back to search',
    actionTo = ROUTES.HOME,
}: NotFoundStateProps) => (
    <NotFoundCard variant="outlined" role="status">
        <Typography variant="h6" component="h1">
            {title}
        </Typography>

        {description && (
            <DescriptionText variant="body2" color="text.secondary">
                {description}
            </DescriptionText>
        )}

        {actionLabel && (
            <Button
                component={RouterLink}
                to={actionTo}
                variant="outlined"
                color="secondary"
            >
                {actionLabel}
            </Button>
        )}
    </NotFoundCard>
);
