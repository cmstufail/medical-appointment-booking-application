import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import BookingPage from "../pages/BookingPage";
import DoctorDetailsPage from "../pages/DoctorDetailsPage";
import Blogs from "../pages/Blogs";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <p>Error</p>,
        children: [
            {
                path: '/',
                element: <Home />,
                hydrateFallbackElement: <p>Loading, Please wait.....</p>,
                loader: () => fetch('../doctors.json')
            },

            {
                path: 'doctor-details/:id',
                element: <DoctorDetailsPage />,
                loader: () => fetch('../doctors.json')
            },

            {
                path: '/booking',
                element: <BookingPage />
            },

            {
                path: '/blogs',
                element: <Blogs />
            },
            {
                path: '/contact',
                element: <p>This is Contact Page</p>,
            },
        ]
    },
])