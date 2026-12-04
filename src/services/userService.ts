import { API_ENDPOINTS, APP_CONFIG } from '@constant';
import {} from '@types';
import { cleanUsernameQuery } from '@utils';

import { apiClient, ApiError } from './apiClient';
import {
    mapGitHubSearchUser,
    mapGitHubSearchUsers,
    mapGitHubUser,
} from './userMapper';

import type {
    GitHubSearchUserItem,
    GitHubSearchUsersResponse,
    GitHubUserResponse,
    PaginatedUsersResponse,
    SearchUsersResponse,
    User,
    UserConnectionType,
} from '@types';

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

const parseTotalPages = (linkHeader: unknown, currentPage: number): number => {
    if (typeof linkHeader !== 'string') {
        return currentPage;
    }

    const lastLink = linkHeader
        .split(',')
        .find((part) => part.includes('rel="last"'));
    const query = lastLink?.split('?')[1]?.split('>')[0];
    const lastPage = Number(new URLSearchParams(query).get('page'));

    return Number.isInteger(lastPage) && lastPage > 0 ? lastPage : currentPage;
};

export const getUserConnections = async (
    type: UserConnectionType,
    page = 1,
    signal?: AbortSignal,
): Promise<PaginatedUsersResponse> => {
    const endpoint =
        type === 'followers'
            ? API_ENDPOINTS.USER_FOLLOWERS
            : API_ENDPOINTS.USER_FOLLOWING;

    const { data, headers } = await apiClient.get<GitHubSearchUserItem[]>(
        endpoint,
        {
            params: {
                page,
                per_page: APP_CONFIG.SEARCH_RESULTS_PER_PAGE,
            },
            signal,
        },
    );

    return {
        items: data.map(mapGitHubSearchUser),
        totalPages: parseTotalPages(headers.link, page),
    };
};
