import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <p>Error</p> ,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/favorites',
                element: <p>Favorites item</p>,
            },

            {
                path: '/booking',
                element: <p>This is a booking page</p>
            },

            {
                path: '/blogs',
                element: <p>This is a blogs page</p>
            },
        ]
    },
])