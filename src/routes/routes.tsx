import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import BookingConfirmation from "../pages/bookingConfirmation/BookingConfirmation";
import Checkout from "../pages/checkout/Checkout";
import Destinations from "../pages/destinations/Destinations";
import Home from "../pages/home/Home";
import PropertyDetails from "../pages/propertieDetails/PropertyDetails";
import PropertiesOptionsRoute from "../pages/propertiesOptions/PropertiesOptionsRoute";
import Register from "../pages/register/Register";
import SignIn from "../pages/signIn/SignIn";
import StaysPage from "../pages/stays/StaysPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/register", element: <Register /> },
      { path: "/signin", element: <SignIn /> },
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
