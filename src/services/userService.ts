import { API_ENDPOINTS, APP_CONFIG } from '@constant';

import { apiClient, ApiError } from './apiClient';
import {
    type GitHubSearchUsersResponse,
    type GitHubUserResponse,
    mapGitHubSearchUsers,
    mapGitHubUser,
} from './userMapper';

import type { SearchUsersResponse, User } from '@types';

/**
 * Strips GitHub search string while preserving valid username.
 */
const cleanUsernameQuery = (query: string): string =>
    query
        .replace(/[:"]/g, ' ')
        .replace(/(^|\s)-+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();

export const searchUsers = async (
    query: string,
    page = 1,
    signal?: AbortSignal,
): Promise<SearchUsersResponse> => {
    const sanitizedQuery = cleanUsernameQuery(query);

    if (!sanitizedQuery) {
        return { items: [], totalCount: 0 };
    }

    const { data } = await apiClient.get<GitHubSearchUsersResponse>(
        API_ENDPOINTS.SEARCH_USERS,
        {
            params: {
                q: `${sanitizedQuery} in:login`,
                per_page: APP_CONFIG.SEARCH_RESULTS_PER_PAGE,
                page,
            },
            signal,
        },
    );
    return mapGitHubSearchUsers(data);
};

export const getUserByUsername = async (
    username: string,
    signal?: AbortSignal,
): Promise<User> => {
    const { data } = await apiClient.get<GitHubUserResponse>(
        `${API_ENDPOINTS.USERS}/${encodeURIComponent(username)}`,
        { signal },
    );
    return mapGitHubUser(data);
};

export const checkIsFollowing = async (
    username: string,
    signal?: AbortSignal,
): Promise<boolean> => {
    try {
        await apiClient.get(
            `${API_ENDPOINTS.FOLLOWING}/${encodeURIComponent(username)}`,
            { signal },
        );
        return true;
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
            return false;
        }
        throw error;
    }
};

export const followUser = async (username: string): Promise<void> => {
    await apiClient.put(
        `${API_ENDPOINTS.FOLLOWING}/${encodeURIComponent(username)}`,
    );
};

export const unfollowUser = async (username: string): Promise<void> => {
    await apiClient.delete(
        `${API_ENDPOINTS.FOLLOWING}/${encodeURIComponent(username)}`,
    );
};
