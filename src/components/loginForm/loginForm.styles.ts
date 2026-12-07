import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

export const LoginWrapper = styled('section')(({ theme }) => ({
    flex: 1,
    width: '100%',
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const LoginCard = styled(Paper)(({ theme }) => ({
    width: '100%',
    maxWidth: theme.mixins.toRem(480),
    padding: theme.spacing(6),
    gap: theme.spacing(5),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
    [theme.breakpoints.up('md')]: {
        padding: theme.spacing(8),
    },
}));

export const CardHeader = styled('div')(({ theme }) => ({
    textAlign: 'center',
    gap: theme.spacing(2),
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const StyledForm = styled('form')(({ theme }) => ({
    gap: theme.spacing(6),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
}));

export const FormFields = styled('div')(({ theme }) => ({
    gap: theme.spacing(4),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
}));

export const FieldGroup = styled('div')(({ theme }) => ({
    gap: theme.spacing(1),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
}));

export const FieldHeader = styled('div')(({ theme }) => ({
    gap: theme.spacing(1),
    ...theme.mixins.flex('space-between', 'baseline'),
}));
