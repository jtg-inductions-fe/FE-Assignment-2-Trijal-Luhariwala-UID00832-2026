import { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import { ERROR_MESSAGES } from '@constant';
import { ApiError, getUserConnections } from '@services';
import { parsePageParam } from '@utils';

import type { SearchUserItem, UserConnectionType } from '@types';

/**
 * Fetches and paginates the authenticated user's followers or following list.
 *
 * @param type - Connection list type "FOLLOWERS" or FOLLOWING".
 * @returns Users, pagination state, loading/error state, and page/retry handlers.
 */
export const useUserConnections = (type: UserConnectionType) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = parsePageParam(searchParams.get('page'));

    const [users, setUsers] = useState<SearchUserItem[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState(0);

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
                    setUsers([]);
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
    }, [currentPage, retryCount, type]);

    const handlePageChange = (nextPage: number) => {
        if (nextPage < 1 || nextPage > totalPages) {
            return;
        }

        const nextParams = new URLSearchParams(searchParams);
        if (nextPage === 1) {
            nextParams.delete('page');
        } else {
            nextParams.set('page', String(nextPage));
        }
        setSearchParams(nextParams);
    };

    const handleRetry = () => {
        setRetryCount((prev) => prev + 1);
    };

    return {
        users,
        currentPage,
        totalPages,
        isLoading,
        error,
        handlePageChange,
        handleRetry,
    };
};
