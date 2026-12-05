import { useCallback } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Returns a back-navigation handler that steps back in browser history when available, or navigates to a fallback route .
 *
 * @param fallbackRoute - Route used as fallback.
 * @returns Callback that performs back.
 */
export const useBackNavigation = (fallbackRoute: string) => {
    const location = useLocation();
    const navigate = useNavigate();

    return useCallback(() => {
        if (location.key !== 'default') {
            void navigate(-1);
            return;
        }

        void navigate(fallbackRoute, { replace: true });
    }, [fallbackRoute, location.key, navigate]);
};
