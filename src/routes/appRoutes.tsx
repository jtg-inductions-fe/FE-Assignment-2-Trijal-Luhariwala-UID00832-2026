import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';
import { Home, NotFound, UserDetail } from '@pages';

import { ProtectedRoute } from './protectedRoutes';

export const AppRoutes = () => (
    <Routes>
        <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.LOGIN} element={<h1>Login Page</h1>} />
            <Route path={ROUTES.USER_DETAIL} element={<UserDetail />} />

            <Route element={<ProtectedRoute />}>
                <Route path={ROUTES.PROFILE} element={<h1>Profile Page</h1>} />
                <Route
                    path={ROUTES.SUGGESTIONS}
                    element={<h1>Who to Follow Page</h1>}
                />
            </Route>

            <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Route>
    </Routes>
);
