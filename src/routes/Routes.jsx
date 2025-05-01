import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import BookingPage from "../pages/BookingPage";
import DoctorDetailsPage from "../pages/DoctorDetailsPage";
import Blogs from "../pages/Blogs";
import AppointmentList from "../pages/AppointmentList";
import Booking from "../pages/Booking";
import ErrorPage from "../pages/ErrorPage";
import ErrorLayout from "../layouts/ErrorLayout";
import SuccessCard from "../components/SuccessCard";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorLayout><ErrorPage /></ErrorLayout>,
        children: [
            {
                path: '/',
                element: <Home />,
                hydrateFallbackElement: <div className="text-center">
                    <span className="loading loading-ball loading-xs"></span>
                    <span className="loading loading-ball loading-sm"></span>
                    <span className="loading loading-ball loading-md"></span>
                    <span className="loading loading-ball loading-lg"></span>
                    <span className="loading loading-ball loading-xl"></span>
                </div>
                ,
                loader: () => fetch('../doctors.json')
            },

            {
                path: 'doctor-details/:id',
                element: <DoctorDetailsPage />,
                loader: () => fetch('../doctors.json')
            },

            {
                path: 'appointmentList',
                element: <AppointmentList />,
                loader: () => fetch('../doctors.json')
            },

            {
                path: '/booking',
                // element: <BookingPage />
                element: <Booking />
            },


            {
                path: '/blogs',
                element: <Blogs />
            },
        ]
    },
])