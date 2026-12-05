import { PageSection } from '@layouts';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Button, Stack, Typography } from '@mui/material';

import { UserList } from '@components';
import { ROUTES } from '@constant';
import { useBackNavigation, useUserConnections } from '@hooks';

import { CONNECTION_COPY, USER_CONNECTION } from './userConnections.constants';
import type { UserConnectionsContainerProps } from './userConnections.types';

/**
 * Container managing paginated followers or following lists.
 *
 * Hooks: Uses useUserConnections for fetching/pagination and useBackNavigation(ROUTES.PROFILE) for back navigation.
 * Handlers: handlePageChange, handleRetry, handleBack.
 * Renders: <PageSection /> with back button, heading, retryable error <Alert />, and <UserList />.
 */
export const UserConnectionsContainer = ({
    type,
}: UserConnectionsContainerProps) => {
    const copy = CONNECTION_COPY[type];
    const handleBack = useBackNavigation(ROUTES.PROFILE);
    const {
        users,
        currentPage,
        totalPages,
        isLoading,
        error,
        handlePageChange,
        handleRetry,
    } = useUserConnections(type);

    return (
        <PageSection
            component="section"
            spacing={4}
            aria-label={copy.SECTION_LABEL}
        >
            <Stack direction="row" alignItems="center" spacing={2}>
                <Button
                    variant="text"
                    color="secondary"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                >
                    {USER_CONNECTION.BACK}
                </Button>
                <Typography variant="h2" component="h1">
                    {copy.TITLE}
                </Typography>
            </Stack>

            {error && (
                <Alert
                    severity="error"
                    variant="outlined"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={handleRetry}
                        >
                            {USER_CONNECTION.RETRY}
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}

            {!error && (
                <UserList
                    users={users}
                    isLoading={isLoading}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    emptyTitle={copy.EMPTY}
                    paginationLabel={copy.PAGINATION_TITLE}
                    onPrevPage={() => handlePageChange(currentPage - 1)}
                    onNextPage={() => handlePageChange(currentPage + 1)}
                />
            )}
        </PageSection>
    );
};
