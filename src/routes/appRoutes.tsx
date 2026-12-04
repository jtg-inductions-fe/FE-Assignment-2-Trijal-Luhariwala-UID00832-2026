import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';
import {
    Followers,
    Following,
    Home,
    Login,
    NotFound,
    Profile,
    UserInfo,
} from '@pages';

import { GuestRoute } from './guestRoute';
import { ProtectedRoute } from './protectedRoute';

export const AppRoutes = () => (
    <Routes>
        <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route element={<GuestRoute />}>
                <Route path={ROUTES.LOGIN} element={<Login />} />
            </Route>
            <Route path={ROUTES.USER_INFO} element={<UserInfo />} />

            <Route element={<ProtectedRoute />}>
                <Route path={ROUTES.PROFILE} element={<Profile />} />
                <Route
                    path={ROUTES.PROFILE_FOLLOWERS}
                    element={<Followers />}
                />
                <Route
                    path={ROUTES.PROFILE_FOLLOWING}
                    element={<Following />}
                />
                <Route
                    path={ROUTES.SUGGESTIONS}
                    element={<h1>Who to Follow Page</h1>}
                />
            </Route>

            <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Route>
    </Routes>
);
