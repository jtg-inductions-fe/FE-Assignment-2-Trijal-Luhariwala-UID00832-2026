import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { ERROR_MESSAGES } from '@constant';
import {
    checkIsFollowing,
    followUser,
    getUserByUsername,
    searchUsers,
    unfollowUser,
} from '@services';

import type { SearchUserItem, SearchUsersResponse, User } from '@types';

export interface UserState {
    search: {
        query: string;
        items: SearchUserItem[];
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
    },
};

const getError = (err: unknown): string =>
    err instanceof Error ? err.message : ERROR_MESSAGES.GENERIC;

export const searchGitHubUsers = createAsyncThunk<
    SearchUsersResponse,
    { query: string; page: number },
    { rejectValue: string }
>(
    'user/searchGitHubUsers',
    async ({ query, page }, { signal, rejectWithValue }) => {
        try {
            return await searchUsers(query, page, signal);
        } catch (err) {
            if (signal.aborted) {
                throw err;
            }
            return rejectWithValue(getError(err));
        }
    },
);

export const fetchUserDetail = createAsyncThunk<
    { user: User; isFollowing: boolean },
    { username: string; checkFollow: boolean },
    { rejectValue: string }
>(
    'user/fetchDetail',
    async ({ username, checkFollow }, { rejectWithValue }) => {
        try {
            const [user, isFollowing] = await Promise.all([
                getUserByUsername(username),
                checkFollow ? checkIsFollowing(username) : false,
            ]);
            return { user, isFollowing };
        } catch (err) {
            return rejectWithValue(getError(err));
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
            return rejectWithValue(getError(err));
        }
    },
);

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
                state.search.totalCount = action.payload.totalCount;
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
            .addCase(fetchUserDetail.pending, (state) => {
                state.detail.isLoading = true;
                state.detail.error = null;
            })
            .addCase(fetchUserDetail.fulfilled, (state, { payload }) => {
                state.detail.user = payload.user;
                state.detail.isFollowing = payload.isFollowing;
                state.detail.isLoading = false;
            })
            .addCase(fetchUserDetail.rejected, (state, action) => {
                state.detail.user = null;
                state.detail.isLoading = false;
                state.detail.error = action.payload ?? ERROR_MESSAGES.GENERIC;
            })
            .addCase(toggleFollowUser.pending, (state) => {
                state.detail.isFollowLoading = true;
                state.detail.error = null;
            })
            .addCase(toggleFollowUser.fulfilled, (state, { payload }) => {
                state.detail.isFollowLoading = false;
                state.detail.isFollowing = payload;
                if (state.detail.user) {
                    state.detail.user.followers += payload ? 1 : -1;
                }
            })
            .addCase(toggleFollowUser.rejected, (state, action) => {
                state.detail.isFollowLoading = false;
                state.detail.error = action.payload ?? ERROR_MESSAGES.GENERIC;
            });
    },
});

export const { clearSearch, clearUserDetail } = userSlice.actions;
export const userReducer = userSlice.reducer;
