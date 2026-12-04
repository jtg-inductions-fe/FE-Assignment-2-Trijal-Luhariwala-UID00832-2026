import { Stack } from '@mui/material';

import { UserInfoCard } from '@components';
import { ROUTES } from '@constant';
import { useAuth } from '@store';

/**
 * Container displaying the authenticated user's profile.
 */
export const ProfileContainer = () => {
    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <Stack
            component="section"
            flex={1}
            spacing={4}
            width="100%"
            mx="auto"
            sx={({ mixins }) => ({ maxWidth: mixins.toRem(720) })}
            aria-label="Personal profile"
        >
            <UserInfoCard
                user={user}
                followersLink={ROUTES.PROFILE_FOLLOWERS}
                followingLink={ROUTES.PROFILE_FOLLOWING}
            />
        </Stack>
    );
};
