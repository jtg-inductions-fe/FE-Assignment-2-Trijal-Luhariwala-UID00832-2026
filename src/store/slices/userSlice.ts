import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { APP_CONFIG, ERROR_MESSAGES } from '@constant';
import {
    ApiError,
    checkIsFollowing,
    followUser,
    getErrorMessage,
    getUserByUsername,
    searchUsers,
    unfollowUser,
} from '@services';

import type { PaginatedUsersResponse, User, UserSummary } from '@types';

export interface UserState {
    search: {
        query: string;
        items: UserSummary[];
        totalCount: number;
        currentPage: number;
        hasSearched: boolean;
        isLoading: boolean;
        error: string | null;
        currentRequestId: string | null;
    };
    detail: {
        user: User | null;
        isFollowing: boolean;
        isLoading: boolean;
        isFollowLoading: boolean;
        error: string | null;
        currentRequestId: string | null;
        isNotFound: boolean;
    };
}

const initialState: UserState = {
    search: {
        query: '',
        items: [],
        totalCount: 0,
        currentPage: 1,
        hasSearched: false,
        isLoading: false,
        error: null,
        currentRequestId: null,
    },
    detail: {
        user: null,
        isFollowing: false,
        isLoading: false,
        isFollowLoading: false,
        error: null,
        currentRequestId: null,
        isNotFound: false,
    },
};

interface RejectValue {
    message: string;
    isNotFound: boolean;
}

export const searchGitHubUsers = createAsyncThunk<
    PaginatedUsersResponse,
    { query: string; page: number },
    { state: { user: UserState }; rejectValue: string }
>(
    'user/searchGitHubUsers',
    async ({ query, page }, { signal, rejectWithValue }) => {
        try {
            return await searchUsers(query, page, signal);
        } catch (err) {
            if (signal.aborted) {
                throw err;
            }
            return rejectWithValue(getErrorMessage(err));
        }
    },
    {
        condition: ({ query, page }, { getState }) => {
            if (query.trim().length < APP_CONFIG.SEARCH_MIN_LENGTH) {
                return false;
            }

            const { search } = getState().user;
            const isSameCachedResult =
                search.query === query &&
                search.currentPage === page &&
                search.hasSearched &&
                !search.error;

            return !isSameCachedResult;
        },
    },
);

export const fetchUserDetail = createAsyncThunk<
    { user: User; isFollowing: boolean },
    { username: string; checkFollow: boolean },
    { rejectValue: RejectValue }
>(
    'user/fetchDetail',
    async ({ username, checkFollow }, { signal, rejectWithValue }) => {
        try {
            const [user, isFollowing] = await Promise.all([
                getUserByUsername(username, signal),
                checkFollow ? checkIsFollowing(username, signal) : false,
            ]);
            return { user, isFollowing };
        } catch (err) {
            if (signal.aborted) {
                throw err;
            }
            const isNotFound = err instanceof ApiError && err.status === 404;
            return rejectWithValue({
                message: getErrorMessage(err),
                isNotFound,
            });
        }
    },
);

export const toggleFollowUser = createAsyncThunk<
    boolean,
    { username: string; isFollowing: boolean },
    { rejectValue: string }
>(
    'user/toggleFollow',
    async ({ username, isFollowing }, { rejectWithValue }) => {
        try {
            if (isFollowing) {
                await unfollowUser(username);
                return false;
            }
            await followUser(username);
            return true;
        } catch (err) {
            return rejectWithValue(getErrorMessage(err));
        }
    },
);

const isActiveDetailUser = (user: User | null, username: string): boolean =>
    user !== null && user.login.toLowerCase() === username.toLowerCase();

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearSearch: (state) => {
            state.search = initialState.search;
        },
        clearUserDetail: (state) => {
            state.detail = initialState.detail;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchGitHubUsers.pending, (state, action) => {
                state.search.currentRequestId = action.meta.requestId;
                state.search.isLoading = true;
                state.search.error = null;
            })
            .addCase(searchGitHubUsers.fulfilled, (state, action) => {
                if (state.search.currentRequestId !== action.meta.requestId) {
                    return;
                }
                state.search.currentRequestId = null;
                state.search.isLoading = false;
                state.search.hasSearched = true;
                state.search.query = action.meta.arg.query;
                state.search.currentPage = action.meta.arg.page;
                state.search.items = action.payload.items;
                state.search.totalCount = action.payload.totalCount ?? 0;
            })
            .addCase(searchGitHubUsers.rejected, (state, action) => {
                if (state.search.currentRequestId !== action.meta.requestId) {
                    return;
                }
                state.search.currentRequestId = null;
                state.search.isLoading = false;
                if (!action.meta.aborted) {
                    state.search.error =
                        action.payload ?? ERROR_MESSAGES.GENERIC;
                }
            })
            .addCase(fetchUserDetail.pending, (state, action) => {
                state.detail.currentRequestId = action.meta.requestId;
                state.detail.isFollowLoading = false;
                state.detail.isLoading = true;
                state.detail.error = null;
            })
            .addCase(fetchUserDetail.fulfilled, (state, action) => {
                if (state.detail.currentRequestId !== action.meta.requestId) {
                    return;
                }
                state.detail.currentRequestId = null;
                state.detail.user = action.payload.user;
                state.detail.isFollowing = action.payload.isFollowing;
                state.detail.isLoading = false;
            })
            .addCase(fetchUserDetail.rejected, (state, action) => {
                if (state.detail.currentRequestId !== action.meta.requestId) {
                    return;
                }
                state.detail.currentRequestId = null;
                state.detail.isLoading = false;
                if (!action.meta.aborted) {
                    const isNotFound = action.payload?.isNotFound ?? false;
                    state.detail.user = null;
                    state.detail.isNotFound = isNotFound;
                    state.detail.error = isNotFound
                        ? null
                        : (action.payload?.message ?? ERROR_MESSAGES.GENERIC);
                }
            })
            .addCase(toggleFollowUser.pending, (state, action) => {
                if (
                    !isActiveDetailUser(
                        state.detail.user,
                        action.meta.arg.username,
                    )
                ) {
                    return;
                }
                state.detail.isFollowLoading = true;
                state.detail.error = null;
            })
            .addCase(toggleFollowUser.fulfilled, (state, action) => {
                if (
                    !isActiveDetailUser(
                        state.detail.user,
                        action.meta.arg.username,
                    )
                ) {
                    return;
                }

                state.detail.isFollowLoading = false;
                state.detail.isFollowing = action.payload;

                if (state.detail.user) {
                    state.detail.user.followers = Math.max(
                        0,
                        state.detail.user.followers + (action.payload ? 1 : -1),
                    );
                }
            })
            .addCase(toggleFollowUser.rejected, (state, action) => {
                if (
                    !isActiveDetailUser(
                        state.detail.user,
                        action.meta.arg.username,
                    )
                ) {
                    return;
                }
                state.detail.isFollowLoading = false;
                state.detail.error = action.payload ?? ERROR_MESSAGES.GENERIC;
            });
    },
});

export const { clearSearch, clearUserDetail } = userSlice.actions;
export const userReducer = userSlice.reducer;
