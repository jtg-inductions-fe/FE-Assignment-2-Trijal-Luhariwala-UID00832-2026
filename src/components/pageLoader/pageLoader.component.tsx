import { Box, CircularProgress, Paper, Typography } from '@mui/material';

import { PAGE_LOADER } from './pageLoader.constants';
import {
    pageLoaderCardSx,
    pageLoaderContainerSx,
    pageLoaderShellSx,
    pageLoaderTextSx,
} from './pageLoader.styles';
import { type PageLoaderProps } from './pageLoader.types';
/**
 * Generic page-level loading fallback displaying an optional global header and box with a spinner and status text.
 */
export const PageLoader = ({
    message = PAGE_LOADER.MESSGAE,
    header,
}: PageLoaderProps) => (
    <Box sx={pageLoaderShellSx}>
        {header}
        <Box
            component="main"
            role="status"
            aria-live="polite"
            aria-busy="true"
            aria-label={message}
            sx={pageLoaderContainerSx}
        >
            <Paper elevation={0} sx={pageLoaderCardSx}>
                <CircularProgress
                    size={32}
                    thickness={4}
                    color="primary"
                    aria-hidden="true"
                />
                <Typography variant="body2" sx={pageLoaderTextSx}>
                    {message}
                </Typography>
            </Paper>
        </Box>
    </Box>
);
