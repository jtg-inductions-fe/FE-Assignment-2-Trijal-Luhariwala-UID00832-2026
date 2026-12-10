export type NotFoundVariant = 'card' | 'page';

/**
 * Props for the  NotFoundState component.
 */
export interface NotFoundStateProps {
    variant?: NotFoundVariant;
    title?: string;
    description?: string;
    actionLabel?: string;
    actionAriaLabel?: string;
    actionTo?: string;
}
