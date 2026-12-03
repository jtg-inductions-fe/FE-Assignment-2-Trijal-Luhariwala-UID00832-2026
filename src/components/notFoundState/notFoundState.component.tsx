import { Link as RouterLink } from 'react-router-dom';

import { Button, Container, Typography } from '@mui/material';

import notFoundImage from '@assets/images/404page.webp';
import { ROUTES } from '@constant';

import {
    DescriptionText,
    HiddenHeading,
    NotFoundCard,
    NotFoundContent,
    NotFoundImage,
    NotFoundWrapper,
} from './notFoundState.styles';
import type { NotFoundStateProps } from './notFoundState.types';

/**
 * Shared 404 component supporting both user not found cards and endpoint not found page.
 */
export const NotFoundState = ({
    variant = 'card',
    title,
    description,
    actionLabel,
    actionAriaLabel,
    actionTo = ROUTES.HOME,
}: NotFoundStateProps) => {
    const isPage = variant === 'page';
    const resolvedTitle =
        title ?? (isPage ? '404 - Page Not Found' : 'Not found');
    const resolvedActionLabel =
        actionLabel ?? (isPage ? 'Back to Home' : 'Back to search');

    if (isPage) {
        return (
            <NotFoundWrapper aria-labelledby="not-found-heading">
                <Container maxWidth="md">
                    <NotFoundContent>
                        <HiddenHeading id="not-found-heading" variant="h1">
                            {resolvedTitle}
                        </HiddenHeading>

                        <NotFoundImage
                            src={notFoundImage}
                            alt="This page does not exist in GitHub Explorer."
                        />

                        {resolvedActionLabel && (
                            <Button
                                component={RouterLink}
                                to={actionTo}
                                variant="contained"
                                color="primary"
                                size="large"
                                aria-label={
                                    actionAriaLabel ??
                                    'Navigate back to GitHub Explorer home page'
                                }
                            >
                                {resolvedActionLabel}
                            </Button>
                        )}
                    </NotFoundContent>
                </Container>
            </NotFoundWrapper>
        );
    }

    return (
        <NotFoundCard variant="outlined" role="status">
            <Typography variant="h6" component="h1">
                {resolvedTitle}
            </Typography>

            {description && (
                <DescriptionText variant="body2" color="text.secondary">
                    {description}
                </DescriptionText>
            )}

            {resolvedActionLabel && (
                <Button
                    component={RouterLink}
                    to={actionTo}
                    variant="outlined"
                    color="secondary"
                    aria-label={actionAriaLabel}
                >
                    {resolvedActionLabel}
                </Button>
            )}
        </NotFoundCard>
    );
};
