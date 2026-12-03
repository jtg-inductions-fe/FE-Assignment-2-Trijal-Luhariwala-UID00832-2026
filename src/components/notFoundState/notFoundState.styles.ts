import { Paper, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const NotFoundCard = styled(Paper)(({ theme }) => ({
    width: '100%',
    padding: theme.spacing(6, 3),
    textAlign: 'center',
    gap: theme.spacing(2),
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const DescriptionText = styled(Typography)(({ theme }) => ({
    maxWidth: theme.mixins.toRem(420),
}));

export const NotFoundWrapper = styled('section')(({ theme }) => ({
    flex: 1,
    width: '100%',
    padding: theme.spacing(6, 0),
    ...theme.mixins.flex('center', 'center'),
}));

export const NotFoundContent = styled('div')(({ theme }) => ({
    width: '100%',
    textAlign: 'center',
    gap: theme.spacing(4),
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const NotFoundImage = styled('img')(({ theme }) => ({
    width: '100%',
    maxWidth: theme.mixins.toRem(520),
    height: 'auto',
    display: 'block',
}));

export const HiddenHeading = styled(Typography)({
    position: 'absolute',
    width: '0.01rem',
    height: '0.01rem',
    margin: '-0.01rem',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
});
