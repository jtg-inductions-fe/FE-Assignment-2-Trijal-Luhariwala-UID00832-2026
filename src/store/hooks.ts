import { useCallback, useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

import { APP_CONFIG } from '@constant';

import {
    selectAuthToken,
    selectAuthUser,
    selectIsAuthenticated,
    selectIsLoggingOut,
} from './selectors/authSelector';
import {
    selectSearchTotalPages,
    selectUserSearch,
} from './selectors/userSelector';
import { clearSearch, searchGitHubUsers } from './slices/userSlice';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const useAuth = () => {
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const user = useAppSelector(selectAuthUser);
    const token = useAppSelector(selectAuthToken);
    const isLoggingOut = useAppSelector(selectIsLoggingOut);
    return { isAuthenticated, user, token, isLoggingOut };
};

/**
 * Returns a debounced value that updates after delay.
 */
export const useDebouncedValue = <T>(value: T, delay: number): T => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
};

const parsePageParam = (value: string | null): number => {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
};

export const useUserSearch = () => {
    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const {
        query,
        items,
        totalCount,
        currentPage,
        hasSearched,
        isLoading,
        error,
    } = useAppSelector(selectUserSearch);
    const totalPages = useAppSelector(selectSearchTotalPages);

    const urlQuery = (searchParams.get('q') ?? '').trim();
    const urlPage = parsePageParam(searchParams.get('page'));

    const [inputValue, setInputValue] = useState(urlQuery);
    const [retryCount, setRetryCount] = useState(0);
    const debouncedInput = useDebouncedValue(
        inputValue,
        APP_CONFIG.SEARCH_DEBOUNCE_MS,
    );

    const trimmedInput = inputValue.trim();
    const isQueryTooShort =
        trimmedInput.length > 0 &&
        trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH;

    const updateUrlParams = useCallback(
        (nextQuery: string, nextPage = 1, replace = false) => {
            if (!nextQuery) {
                setSearchParams({}, { replace });
                return;
            }

            const params: Record<string, string> = { q: nextQuery };
            if (nextPage > 1) {
                params.page = String(nextPage);
            }
            setSearchParams(params, { replace });
        },
        [setSearchParams],
    );

    useEffect(() => {
        setInputValue((prev) => {
            const trimmedPrev = prev.trim();
            if (trimmedPrev === urlQuery) {
                return prev;
            }
            if (
                !urlQuery &&
                trimmedPrev.length > 0 &&
                trimmedPrev.length < APP_CONFIG.SEARCH_MIN_LENGTH
            ) {
                return prev;
            }
            return urlQuery;
        });
    }, [urlQuery]);

    useEffect(() => {
        const debouncedTrimmed = debouncedInput.trim();

        if (debouncedTrimmed !== trimmedInput) {
            return;
        }

        if (
            debouncedTrimmed.length < APP_CONFIG.SEARCH_MIN_LENGTH ||
            debouncedTrimmed === urlQuery
        ) {
            return;
        }

        updateUrlParams(debouncedTrimmed, 1, false);
    }, [debouncedInput, trimmedInput, updateUrlParams, urlQuery]);

    useEffect(() => {
        if (urlQuery.length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            dispatch(clearSearch());
            return;
        }

        const request = dispatch(
            searchGitHubUsers({ query: urlQuery, page: urlPage }),
        );

        return () => {
            request.abort();
        };
    }, [dispatch, retryCount, urlPage, urlQuery]);

    const handleInputChange = (value: string) => {
        setInputValue(value);

        if (value.trim().length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            if (urlQuery) {
                updateUrlParams('', 1, true);
            }
            dispatch(clearSearch());
        }
    };

    const handleClear = () => {
        setInputValue('');
        if (urlQuery) {
            updateUrlParams('', 1, true);
        }
        dispatch(clearSearch());
    };

    const handleSubmit = () => {
        if (trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            if (urlQuery) {
                updateUrlParams('', 1, true);
            }
            dispatch(clearSearch());
            return;
        }

        if (trimmedInput !== urlQuery || urlPage !== 1) {
            updateUrlParams(trimmedInput, 1, false);
            return;
        }

        if (error && !isLoading) {
            setRetryCount((count) => count + 1);
        }
    };

    const handlePageChange = (page: number) => {
        if (urlQuery.length < APP_CONFIG.SEARCH_MIN_LENGTH || page < 1) {
            return;
        }

        updateUrlParams(urlQuery, page, false);
    };

    return {
        inputValue,
        query,
        items,
        totalCount,
        currentPage,
        totalPages,
        hasSearched,
        isLoading,
        error,
        isQueryTooShort,
        handleInputChange,
        handleClear,
        handleSubmit,
        handlePageChange,
    };
};
