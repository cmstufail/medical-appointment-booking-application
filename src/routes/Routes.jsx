import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import DoctorDetailsPage from "../pages/DoctorDetailsPage";
import Blogs from "../pages/Blogs";
import Booking from "../pages/Booking";
import ErrorPage from "../pages/ErrorPage";
import ErrorLayout from "../layouts/ErrorLayout";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorLayout><ErrorPage /></ErrorLayout>,
        children: [
            {
                path: '/',
                element: <Home />,
                loader: () => fetch('../doctors.json')
            },

            {
                path: 'doctor-details/:id',
                element: <DoctorDetailsPage />,
                loader: () => fetch('../doctors.json')
            },

            {
                path: '/booking',
                // element: <BookingPage />
                element: <Booking />
            },


            {
                path: '/blogs',
                element: <Blogs />,
                loader: () => fetch('../blog.json')
            },
        ]
    },
])