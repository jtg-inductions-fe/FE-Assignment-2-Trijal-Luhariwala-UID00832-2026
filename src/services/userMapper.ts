import type {
    GitHubSearchUserItem,
    GitHubSearchUsersResponse,
    GitHubUserResponse,
    SearchUserItem,
    SearchUsersResponse,
    User,
} from '@types';

export const mapGitHubUser = (u: GitHubUserResponse): User => ({
    id: u.id,
    login: u.login,
    name: u.name,
    avatarUrl: u.avatar_url,
    profileUrl: u.html_url,
    bio: u.bio,
    location: u.location,
    blog: u.blog,
    email: u.email,
    followers: u.followers,
    following: u.following,
    publicRepos: u.public_repos,
    createdAt: u.created_at,
});

export const mapGitHubSearchUsers = (
    res: GitHubSearchUsersResponse,
): SearchUsersResponse => ({
    totalCount: res.total_count,
    items: res.items.map(mapGitHubSearchUser),
});

export const mapGitHubSearchUser = (
    item: GitHubSearchUserItem,
): SearchUserItem => ({
    id: item.id,
    login: item.login,
    avatarUrl: item.avatar_url,
    profileUrl: item.html_url,
});
