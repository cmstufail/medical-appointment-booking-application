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
                hydrateFallbackElement: <p>Loading, Please wait.....</p>,
                loader: () => fetch('/doctors.json')
            },

            {
                path: '/booking',
                element: <p>This is a booking page</p>
            },

            {
                path: '/blogs',
                element: <p>This is a blogs page</p>
            },
            {
                path: '/contact',
                element: <p>This is Contact Page</p>,
            },
        ]
    },
])