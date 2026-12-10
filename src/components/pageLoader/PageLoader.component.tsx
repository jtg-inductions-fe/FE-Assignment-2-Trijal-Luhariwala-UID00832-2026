import { CircularProgress } from '@mui/material';

import { PAGE_LOADER } from './PageLoader.constants';
import {
    PageLoaderCard,
    PageLoaderContainer,
    PageLoaderText,
} from './PageLoader.styles';
import { type PageLoaderProps } from './PageLoader.types';

/**
 * Generic page-level loading fallback displaying a spinner and status text.
 */
export const PageLoader = ({
    message = PAGE_LOADER.MESSAGE,
}: PageLoaderProps) => (
    <PageLoaderContainer role="status" aria-busy="true">
        <PageLoaderCard>
            <CircularProgress
                size={32}
                thickness={4}
                color="primary"
                aria-hidden="true"
            />
            <PageLoaderText variant="body2">{message}</PageLoaderText>
        </PageLoaderCard>
    </PageLoaderContainer>
);
