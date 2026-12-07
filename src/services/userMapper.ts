import { APP_CONFIG } from '@constant';

import type {
    GitHubSearchUsersResponse,
    GitHubUserResponse,
    GitHubUserSummaryDto,
    PaginatedUsersResponse,
    User,
    UserSummary,
} from '@types';

/**
 * Maps a GitHub user summary DTO to the domain `UserSummary` model.
 *
 * @param item - Raw GitHub user summary payload.
 * @returns Normalized user summary.
 */
export const mapGitHubUserSummary = (
    item: GitHubUserSummaryDto,
): UserSummary => ({
    id: item.id,
    login: item.login,
    avatarUrl: item.avatar_url,
    profileUrl: item.html_url,
});

export const mapGitHubUser = (user: GitHubUserResponse): User => ({
    ...mapGitHubUserSummary(user),
    name: user.name,
    bio: user.bio,
    location: user.location,
    blog: user.blog,
    email: user.email,
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos,
    createdAt: user.created_at,
});

export const mapGitHubSearchUsers = (
    result: GitHubSearchUsersResponse,
): PaginatedUsersResponse => {
    const cappedTotal = Math.min(
        result.total_count,
        APP_CONFIG.SEARCH_MAX_RESULTS,
    );

    return {
        items: result.items.map(mapGitHubUserSummary),
        totalPages: Math.max(
            1,
            Math.ceil(cappedTotal / APP_CONFIG.USERS_PAGE_SIZE),
        ),
        totalCount: result.total_count,
    };
};
