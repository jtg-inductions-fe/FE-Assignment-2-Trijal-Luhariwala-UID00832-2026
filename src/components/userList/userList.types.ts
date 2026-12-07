import type { UserSummary } from '@types';
/**
 * Props for the UserList component.
 */
export interface UserListProps {
    users: UserSummary[];
    isLoading: boolean;
    currentPage: number;
    totalPages: number;
    headerText?: string;
    emptyTitle: string;
    emptySubtitle?: string;
    paginationLabel?: string;
    onPrevPage: () => void;
    onNextPage: () => void;
}
