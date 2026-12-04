import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Button, Stack, Typography } from '@mui/material';

import { UserList } from '@components';
import { ERROR_MESSAGES, ROUTES } from '@constant';
import { ApiError, getUserConnections } from '@services';
import { type SearchUserItem } from '@types';

import { CONNECTION_COPY } from './userConnections.constants';
import { UserConnectionsContainerProps } from './userConnections.types';

/**
 * Container managing paginated followers or following lists.
 */
export const UserConnectionsContainer = ({
    type,
}: UserConnectionsContainerProps) => {
    const navigate = useNavigate();
    const copy = CONNECTION_COPY[type];

    const [users, setUsers] = useState<SearchUserItem[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const loadConnections = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await getUserConnections(
                    type,
                    currentPage,
                    controller.signal,
                );

                if (!controller.signal.aborted) {
                    setUsers(data.items);
                    setTotalPages(data.totalPages);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err instanceof ApiError
                            ? err.message
                            : ERROR_MESSAGES.GENERIC,
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void loadConnections();

        return () => {
            controller.abort();
        };
    }, [currentPage, type]);

    const handlePageChange = (nextPage: number) => {
        if (nextPage >= 1 && nextPage <= totalPages) {
            setCurrentPage(nextPage);
        }
    };

    const handleBack = () => {
        void navigate(ROUTES.PROFILE, { replace: true });
    };

    return (
        <Stack
            component="section"
            flex={1}
            spacing={4}
            width="100%"
            mx="auto"
            sx={({ mixins }) => ({ maxWidth: mixins.toRem(640) })}
            aria-label={copy.sectionLabel}
        >
            <Stack direction="row" alignItems="center" spacing={2}>
                <Button
                    variant="text"
                    color="secondary"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                >
                    Back
                </Button>
                <Typography variant="h2" component="h1">
                    {copy.title}
                </Typography>
            </Stack>

            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            {(!error || users.length > 0) && (
                <UserList
                    users={users}
                    isLoading={isLoading}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    emptyTitle={copy.emptyTitle}
                    paginationLabel={copy.paginationLabel}
                    onPrevPage={() => handlePageChange(currentPage - 1)}
                    onNextPage={() => handlePageChange(currentPage + 1)}
                />
            )}
        </Stack>
    );
};
