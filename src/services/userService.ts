import { API_ENDPOINTS, APP_CONFIG } from '@constant';
import { cleanUsernameQuery, parseTotalPages } from '@utils';

import { apiClient } from './apiClient';
import { ApiError } from './error';
import {
    mapGitHubSearchUsers,
    mapGitHubUser,
    mapGitHubUserSummary,
} from './userMapper';

import type {
    GitHubSearchUsersResponse,
    GitHubUserResponse,
    GitHubUserSummaryDto,
    PaginatedUsersResponse,
    User,
    UserConnectionType,
    UserSummary,
} from '@types';

export const searchUsers = async (
    query: string,
    page = 1,
    signal?: AbortSignal,
): Promise<PaginatedUsersResponse> => {
    const sanitizedQuery = cleanUsernameQuery(query);

    if (!sanitizedQuery) {
        return { items: [], totalPages: 1, totalCount: 0 };
    }

    const { data } = await apiClient.get<GitHubSearchUsersResponse>(
        API_ENDPOINTS.SEARCH_USERS,
        {
            params: {
                q: `${sanitizedQuery} in:login`,
                per_page: APP_CONFIG.USERS_PAGE_SIZE,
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

const CONNECTION_ENDPOINTS: Record<UserConnectionType, string> = {
    FOLLOWERS: API_ENDPOINTS.AUTH_USER_FOLLOWERS,
    FOLLOWING: API_ENDPOINTS.AUTH_USER_FOLLOWING,
};

/**
 * Returns paginated user response from API call
 * @param type - connection type (FOLLOWERS/FOLLOWING)
 * @param page - pagination page number
 * @param signal - optional abort signal controller
 * @returns - Paginated list of User
 */
export const getUserConnections = async (
    type: UserConnectionType,
    page = 1,
    signal?: AbortSignal,
): Promise<PaginatedUsersResponse> => {
    const endpoint = CONNECTION_ENDPOINTS[type];

    const { data, headers } = await apiClient.get<GitHubUserSummaryDto[]>(
        endpoint,
        {
            params: {
                page,
                per_page: APP_CONFIG.USERS_PAGE_SIZE,
            },
            signal,
        },
    );

    return {
        items: data.map(mapGitHubUserSummary),
        totalPages: parseTotalPages(headers.link, page),
    };
};

/**
 * Fetches a batch of GitHub users whose numeric ID is greater than since to populate the suggestions pool.
 * @param since - User ID cursor; returns users with id > since
 * @param signal - Optional abort signal to cancel the request
 * @returns List of mapped user summaries
 */
export const getUserSuggestions = async (
    since: number,
    signal?: AbortSignal,
): Promise<UserSummary[]> => {
    const { data } = await apiClient.get<GitHubUserSummaryDto[]>(
        API_ENDPOINTS.USERS,
        {
            params: {
                since,
                per_page: APP_CONFIG.SUGGESTIONS_BATCH,
            },
            signal,
        },
    );

    return data.map(mapGitHubUserSummary);
};
