import type { SxProps, Theme } from '@mui/material';

export const pageLoaderShellSx: SxProps<Theme> = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100%',
    flex: 1,
    bgcolor: 'background.default',
};

export const pageLoaderContainerSx: SxProps<Theme> = {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    p: 3,
};

export const pageLoaderCardSx: SxProps<Theme> = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    px: 5,
    py: 4,
    borderRadius: 2,
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    boxShadow: 6,
};

export const pageLoaderTextSx: SxProps<Theme> = {
    color: 'text.secondary',
    fontWeight: 500,
    letterSpacing: '0.02em',
};
