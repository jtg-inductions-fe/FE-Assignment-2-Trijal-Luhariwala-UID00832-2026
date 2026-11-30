import { API_ENDPOINTS, LOGIN_ERROR_MESSAGES } from '@constant';

import { apiClient, ApiError } from './apiClient';
import { type GitHubUserResponse, mapGitHubUser } from './userMapper';

import type { User } from '@types';

/**
 * Validates a GitHub Personal Access Token and returns the user.
 *
 * @param token - GitHub Personal Access Token.
 */
export const fetchAuthenticatedUser = async (token: string): Promise<User> => {
    try {
        const { data } = await apiClient.get<GitHubUserResponse>(
            API_ENDPOINTS.AUTH_USER,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        );
        return mapGitHubUser(data);
    } catch (error) {
        if (error instanceof ApiError) {
            if (error.status === 401) {
                throw new Error(LOGIN_ERROR_MESSAGES.INVALID_CREDENTIALS);
            }
            if (error.status === 403) {
                throw new Error(LOGIN_ERROR_MESSAGES.FORBIDDEN_ACCESS);
            }
        }
        throw error;
    }
};
