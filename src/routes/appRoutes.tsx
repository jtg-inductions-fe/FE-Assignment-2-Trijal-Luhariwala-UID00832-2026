import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';
import { Home, LoginForm, NotFound, UserInfo } from '@pages';

import { GuestRoutes } from './guestRoutes';
import { ProtectedRoute } from './protectedRoutes';

export const AppRoutes = () => (
    <Routes>
        <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route element={<GuestRoutes />}>
                <Route path={ROUTES.LOGIN} element={<LoginForm />} />
            </Route>
            <Route path={ROUTES.USER_INFO} element={<UserInfo />} />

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
