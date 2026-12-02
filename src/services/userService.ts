import { API_ENDPOINTS, APP_CONFIG } from '@constant';
import { cleanUsernameQuery } from '@utils';

import { apiClient, ApiError } from './apiClient';
import { mapGitHubSearchUsers, mapGitHubUser } from './userMapper';

import type {
    GitHubSearchUsersResponse,
    GitHubUserResponse,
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

const parseLastPage = (
    linkHeader: string | undefined,
    currentPage: number,
): number => {
    if (!linkHeader) {
        return currentPage;
    }

    const lastMatch = linkHeader.match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/);
    return lastMatch ? Number(lastMatch[1]) : currentPage;
};

export interface PaginatedUsersResponse {
    items: SearchUserItem[];
    totalPages: number;
}

/**
 * Fetches list of followers for the authenticated user.
 * @param page
 */
export const getCurrentUserFollowers = async (
    page = 1,
): Promise<PaginatedUsersResponse> => {
    const response = await apiClient.get<GitHubSearchUserItem[]>(
        API_ENDPOINTS.USER_FOLLOWERS,
        {
            params: {
                per_page: APP_CONFIG.SEARCH_RESULTS_PER_PAGE,
                page,
            },
        },
    );

    const linkHeader = response.headers.link as string | undefined;

    return {
        items: response.data.map(mapGitHubSearchUser),
        totalPages: parseLastPage(linkHeader, page),
    };
};
