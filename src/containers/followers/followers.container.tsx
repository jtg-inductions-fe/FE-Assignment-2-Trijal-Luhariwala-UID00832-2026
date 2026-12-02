import { useCallback, useEffect, useRef, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Button, Stack, Typography } from '@mui/material';

import { UserList } from '@components';
import { ERROR_MESSAGES, ROUTES } from '@constant';
import { getCurrentUserFollowers } from '@services';

import type { SearchUserItem } from '@types';

/**
 * Container giving paginated followers list for the auth user.
 */
export const FollowersContainer = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState<SearchUserItem[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const controllerRef = useRef<AbortController | null>(null);

    const fetchFollowersPage = useCallback(async (page: number) => {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        setIsLoading(true);
        setError(null);

        try {
            const data = await getCurrentUserFollowers(page);

            if (!controller.signal.aborted) {
                setUsers(data.items);
                setCurrentPage(page);
                setTotalPages(data.totalPages);
            }
        } catch (err) {
            if (!controller.signal.aborted) {
                setError(
                    err instanceof Error ? err.message : ERROR_MESSAGES.GENERIC,
                );
            }
        } finally {
            if (!controller.signal.aborted) {
                setIsLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        void fetchFollowersPage(1);

        return () => {
            controllerRef.current?.abort();
        };
    }, [fetchFollowersPage]);

    const handleBack = () => {
        const historyState = window.history.state as { idx?: number } | null;

        if ((historyState?.idx ?? 0) > 0) {
            void navigate(-1);
            return;
        }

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
            aria-label="Your followers"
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
                <Typography variant="h2">Your Followers</Typography>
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
                    emptyTitle="No followers yet."
                    paginationLabel="Followers pagination"
                    onPrevPage={() => {
                        void fetchFollowersPage(currentPage - 1);
                    }}
                    onNextPage={() => {
                        void fetchFollowersPage(currentPage + 1);
                    }}
                />
            )}
        </Stack>
    );
};
