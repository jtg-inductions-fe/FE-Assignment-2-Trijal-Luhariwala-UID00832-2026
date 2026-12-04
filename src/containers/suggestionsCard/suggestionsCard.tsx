import { useCallback, useEffect, useRef, useState } from 'react';

import { SuggestionsCard } from '@components';
import { APP_CONFIG, ERROR_MESSAGES } from '@constant';
import {
    ApiError,
    followUser,
    getUserSuggestions,
    unfollowUser,
} from '@services';
import { useAuth } from '@store';

import type { SearchUserItem } from '@types';

const getRandomSinceId = (): number =>
    Math.floor(Math.random() * APP_CONFIG.SUGGESTIONS_MAX_SINCE_ID);

/**
 * Container managing random GitHub user suggestions, local buffering and refilling
 */
export const SuggestionsCardContainer = () => {
    const { user: authUser } = useAuth();
    const currentLogin = authUser?.login.toLowerCase() ?? '';

    const [visibleUsers, setVisibleUsers] = useState<SearchUserItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [followedLogins, setFollowedLogins] = useState<string[]>([]);
    const [pendingLogins, setPendingLogins] = useState<string[]>([]);

    const poolRef = useRef<SearchUserItem[]>([]);
    const seenIdsRef = useRef<Set<number>>(new Set());
    const inFlightRef = useRef<Promise<void> | null>(null);
    const controllerRef = useRef<AbortController | null>(null);

    const fetchBatchIntoPool = useCallback(async (): Promise<void> => {
        if (inFlightRef.current) {
            return inFlightRef.current;
        }

        const signal = controllerRef.current?.signal;

        const request = (async () => {
            const batch = await getUserSuggestions(getRandomSinceId(), signal);

            if (signal?.aborted) {
                return;
            }

            const freshUsers = batch.filter((item) => {
                if (
                    item.login.toLowerCase() === currentLogin ||
                    seenIdsRef.current.has(item.id)
                ) {
                    return false;
                }
                seenIdsRef.current.add(item.id);
                return true;
            });

            poolRef.current = [...poolRef.current, ...freshUsers];
        })().finally(() => {
            inFlightRef.current = null;
        });

        inFlightRef.current = request;
        return request;
    }, [currentLogin]);

    const prefetchIfLow = useCallback(() => {
        if (
            poolRef.current.length <= APP_CONFIG.SUGGESTIONS_STORE_THRESHOLD &&
            !inFlightRef.current
        ) {
            void fetchBatchIntoPool().catch(() => {});
        }
    }, [fetchBatchIntoPool]);

    const pullNextSuggestions = useCallback(
        async (count: number): Promise<SearchUserItem[]> => {
            if (poolRef.current.length < count) {
                await fetchBatchIntoPool();
            }

            const next = poolRef.current.splice(0, count);
            prefetchIfLow();
            return next;
        },
        [fetchBatchIntoPool, prefetchIfLow],
    );

    useEffect(() => {
        const controller = new AbortController();
        controllerRef.current = controller;
        poolRef.current = [];
        seenIdsRef.current.clear();
        inFlightRef.current = null;

        const loadInitial = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const initial = await pullNextSuggestions(
                    Number(APP_CONFIG.SUGGESTIONS_VISIBLE),
                );
                if (!controller.signal.aborted) {
                    setVisibleUsers(initial);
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

        void loadInitial();

        return () => {
            controller.abort();
            inFlightRef.current = null;
        };
    }, [pullNextSuggestions]);

    const handleRefresh = async () => {
        setError(null);

        if (poolRef.current.length >= APP_CONFIG.SUGGESTIONS_VISIBLE) {
            const next = poolRef.current.splice(
                0,
                Number(APP_CONFIG.SUGGESTIONS_VISIBLE),
            );
            setVisibleUsers(next);
            prefetchIfLow();
            return;
        }

        setIsLoading(true);

        try {
            const next = await pullNextSuggestions(
                Number(APP_CONFIG.SUGGESTIONS_VISIBLE),
            );
            if (!controllerRef.current?.signal.aborted) {
                setVisibleUsers(next);
            }
        } catch (err) {
            if (!controllerRef.current?.signal.aborted) {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : ERROR_MESSAGES.GENERIC,
                );
            }
        } finally {
            if (!controllerRef.current?.signal.aborted) {
                setIsLoading(false);
            }
        }
    };

    const handleDismiss = async (userId: number) => {
        setError(null);

        if (poolRef.current.length > 0) {
            const [replacement] = poolRef.current.splice(0, 1);
            setVisibleUsers((prev) =>
                prev.map((item) => (item.id === userId ? replacement : item)),
            );
            prefetchIfLow();
            return;
        }

        try {
            const [replacement] = await pullNextSuggestions(1);
            if (!controllerRef.current?.signal.aborted) {
                setVisibleUsers((prev) =>
                    replacement
                        ? prev.map((item) =>
                              item.id === userId ? replacement : item,
                          )
                        : prev.filter((item) => item.id !== userId),
                );
            }
        } catch (err) {
            if (!controllerRef.current?.signal.aborted) {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : ERROR_MESSAGES.GENERIC,
                );
            }
        }
    };

    const handleToggleFollow = async (username: string) => {
        const isCurrentlyFollowed = followedLogins.includes(username);

        setError(null);
        setPendingLogins((prev) => [...prev, username]);

        try {
            if (isCurrentlyFollowed) {
                await unfollowUser(username);
                setFollowedLogins((prev) =>
                    prev.filter((login) => login !== username),
                );
            } else {
                await followUser(username);
                setFollowedLogins((prev) => [...prev, username]);
            }
        } catch (err) {
            setError(
                err instanceof ApiError ? err.message : ERROR_MESSAGES.GENERIC,
            );
        } finally {
            setPendingLogins((prev) =>
                prev.filter((login) => login !== username),
            );
        }
    };

    return (
        <SuggestionsCard
            users={visibleUsers}
            isLoading={isLoading}
            error={error}
            followedLogins={followedLogins}
            pendingLogins={pendingLogins}
            onRefresh={() => {
                void handleRefresh();
            }}
            onDismiss={(userId) => {
                void handleDismiss(userId);
            }}
            onToggleFollow={(username) => {
                void handleToggleFollow(username);
            }}
        />
    );
};
