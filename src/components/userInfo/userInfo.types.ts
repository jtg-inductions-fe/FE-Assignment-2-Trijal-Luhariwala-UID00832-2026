import type { ReactNode } from 'react';

import type { User } from '@types';

/**
 * Props for the UserInfoCard component.
 */
export interface UserInfoCardProps {
    user: User;
    actions?: ReactNode;
    followersLink?: string;
    followingLink?: string;
}

export interface UserStatProps {
    count: number;
    label: string;
    link?: string;
    icon?: ReactNode;
}
