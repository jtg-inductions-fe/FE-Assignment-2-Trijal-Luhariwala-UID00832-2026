import { Paper, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const NotFoundCard = styled(Paper)(({ theme }) => ({
    width: '100%',
    padding: theme.spacing(6, 3),
    textAlign: 'center',
    gap: theme.spacing(2),
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const IconWrapper = styled('div')(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontSize: theme.mixins.toRem(48),
    lineHeight: 1,
    ...theme.mixins.flex('center', 'center'),
}));

export const DescriptionText = styled(Typography)(({ theme }) => ({
    maxWidth: theme.mixins.toRem(420),
}));
