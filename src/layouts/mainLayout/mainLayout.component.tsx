import { Suspense } from 'react';

import { Outlet } from 'react-router-dom';

import { PageLoader } from '@components';
import { NavbarContainer } from '@containers';

import { LayoutRoot, MainContent } from './mainLayout.styles';

/**
 * Primary application shell that keeps global navigation bar mounted along with displaying loader.
 */
export const MainLayout = () => (
    <LayoutRoot>
        <NavbarContainer />
        <MainContent>
            <Suspense fallback={<PageLoader />}>
                <Outlet />
            </Suspense>
        </MainContent>
    </LayoutRoot>
);
