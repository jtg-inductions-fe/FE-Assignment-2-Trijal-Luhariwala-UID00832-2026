import { CircularProgress } from '@mui/material';

import { PAGE_LOADER } from './pageLoader.constants';
import {
    PageLoaderCard,
    PageLoaderContainer,
    PageLoaderText,
} from './pageLoader.styles';
import { type PageLoaderProps } from './pageLoader.types';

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
