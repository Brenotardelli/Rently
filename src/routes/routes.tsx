import { createBrowserRouter } from "react-router-dom";
import SessionRoute from "./SessionRoute";
import Help from "../pages/help/Help";
import NotFound from "../pages/NotFound";
import Layout from "../components/layout/Layout";
import BookingConfirmation from "../pages/bookingConfirmation/BookingConfirmation";
import Checkout from "../pages/checkout/Checkout";
import Dashboard from "../pages/dashboard/Dashboard";
import Destinations from "../pages/destinations/Destinations";
import Favorites from "../pages/favorites/Favorites";
import Home from "../pages/home/Home";
import PropertyDetails from "../pages/propertieDetails/PropertyDetails";
import PropertiesOptionsRoute from "../pages/propertiesOptions/PropertiesOptionsRoute";
import StaysPage from "../pages/stays/StaysPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/auth/confirm",
        lazy: async () => ({ Component: (await import("../pages/register/ConfirmEmail")).default }),
      },
      {
        element: <SessionRoute guestOnly />,
        children: [
          { path: "/register", lazy: async () => ({ Component: (await import("../pages/register/Register")).default }) },
          { path: "/signin", lazy: async () => ({ Component: (await import("../pages/signIn/SignIn")).default }) },
        ],
      },
      {
        element: <SessionRoute />,
        children: [{ path: "/dashboard", element: <Dashboard /> }],
      },
      { path: "/forgot-password", lazy: async () => ({ Component: (await import("../pages/password/PasswordPage")).default }) },
      {
        path: "/reset-password",
        lazy: async () => {
          const PasswordPage = (await import("../pages/password/PasswordPage")).default;
          return { element: <PasswordPage reset /> };
        },
      },
      { path: "/help", element: <Help /> },
      { path: "*", element: <NotFound /> },
      { path: "/favorites", element: <Favorites /> },
      { path: "/stays", element: <StaysPage /> },
      { path: "/destinations", element: <Destinations /> },
      {
        path: "/destinations/:slug",
        element: <PropertiesOptionsRoute />,
      },
      { path: "/properties/:id", element: <PropertyDetails /> },
      { path: "/checkout/:id", element: <Checkout /> },
      { path: "/booking-confirmation", element: <BookingConfirmation /> },
    ],
  },
]);
