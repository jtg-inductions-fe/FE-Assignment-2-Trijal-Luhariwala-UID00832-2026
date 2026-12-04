import { API_ENDPOINTS } from '@constant';

import { apiClient } from './apiClient';
import { mapGitHubUser } from './userMapper';

import type { GitHubUserResponse, User } from '@types';

/**
 * Validates a Github PAT and returns the authenticated user.
 * @param token - GitHub PAT
 */
export const fetchAuthenticatedUser = async (token: string): Promise<User> => {
    const { data } = await apiClient.get<GitHubUserResponse>(
        API_ENDPOINTS.AUTH_USER,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

    return mapGitHubUser(data);
};
