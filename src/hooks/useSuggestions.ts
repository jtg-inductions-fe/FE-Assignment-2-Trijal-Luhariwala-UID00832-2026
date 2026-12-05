import { useCallback, useEffect, useRef, useState } from 'react';

import axios from 'axios';

import { APP_CONFIG } from '@constant';
import { followUser, getUserSuggestions, unfollowUser } from '@services';
import { useAuth } from '@store';
import { type SearchUserItem } from '@types';
import { getError } from '@utils';

const getRandomSinceId = (): number =>
    Math.floor(Math.random() * APP_CONFIG.SUGGESTIONS_MAX_SINCE_ID);

/**
 * Manages random GitHub user suggestions with local pool storage, refilling and follow toggles.
 * @returns Visible suggestions, status, follow states, and handlers.
 */
export const useSuggestions = () => {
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

    const takeSuggestions = useCallback(
        async (
            count: number,
            signal?: AbortSignal,
        ): Promise<SearchUserItem[]> => {
            const refillPool = (): Promise<void> => {
                if (inFlightRef.current) {
                    return inFlightRef.current;
                }

                const request = getUserSuggestions(getRandomSinceId(), signal)
                    .then((batch) => {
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

                        poolRef.current.push(...freshUsers);
                    })
                    .finally(() => {
                        if (inFlightRef.current === request) {
                            inFlightRef.current = null;
                        }
                    });

                inFlightRef.current = request;
                return request;
            };

            if (poolRef.current.length < count) {
                await refillPool();
            }

            const next = poolRef.current.splice(0, count);

            if (
                poolRef.current.length <=
                    APP_CONFIG.SUGGESTIONS_STORE_THRESHOLD &&
                !inFlightRef.current
            ) {
                void refillPool().catch(() => {});
            }

            return next;
        },
        [currentLogin],
    );

    const loadBatch = useCallback(
        async (signal?: AbortSignal) => {
            const count = APP_CONFIG.SUGGESTIONS_VISIBLE;
            setError(null);

            if (poolRef.current.length < count) {
                setIsLoading(true);
            }

            try {
                const next = await takeSuggestions(count, signal);
                if (!signal?.aborted) {
                    setVisibleUsers(next);
                }
            } catch (err) {
                if (!signal?.aborted && !axios.isCancel(err)) {
                    setError(getError(err));
                }
            } finally {
                if (!signal?.aborted) {
                    setIsLoading(false);
                }
            }
        },
        [takeSuggestions],
    );

    useEffect(() => {
        const controller = new AbortController();
        controllerRef.current = controller;
        poolRef.current = [];
        seenIdsRef.current.clear();
        inFlightRef.current = null;

        void loadBatch(controller.signal);

        return () => {
            controller.abort();
            inFlightRef.current = null;
        };
    }, [loadBatch]);

    const handleRefresh = () => {
        void loadBatch(controllerRef.current?.signal);
    };

    const handleDismiss = (userId: number) => {
        const signal = controllerRef.current?.signal;
        setError(null);

        void takeSuggestions(1, signal)
            .then(([replacement]) => {
                if (signal?.aborted) {
                    return;
                }

                setVisibleUsers((prev) =>
                    replacement
                        ? prev.map((item) =>
                              item.id === userId ? replacement : item,
                          )
                        : prev.filter((item) => item.id !== userId),
                );
            })
            .catch((err: unknown) => {
                if (!signal?.aborted && !axios.isCancel(err)) {
                    setError(getError(err));
                }
            });
    };

    const handleToggleFollow = (username: string) => {
        if (pendingLogins.includes(username)) {
            return;
        }

        const signal = controllerRef.current?.signal;
        const isFollowed = followedLogins.includes(username);

        setError(null);
        setPendingLogins((prev) => [...prev, username]);

        void (isFollowed ? unfollowUser(username) : followUser(username))
            .then(() => {
                if (signal?.aborted) {
                    return;
                }

                setFollowedLogins((prev) =>
                    isFollowed
                        ? prev.filter((login) => login !== username)
                        : [...prev, username],
                );
            })
            .catch((err: unknown) => {
                if (!signal?.aborted && !axios.isCancel(err)) {
                    setError(getError(err));
                }
            })
            .finally(() => {
                if (!signal?.aborted) {
                    setPendingLogins((prev) =>
                        prev.filter((login) => login !== username),
                    );
                }
            });
    };

    return {
        visibleUsers,
        isLoading,
        error,
        followedLogins,
        pendingLogins,
        handleRefresh,
        handleDismiss,
        handleToggleFollow,
    };
};
