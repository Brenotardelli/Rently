import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Home from "../pages/home/Home";
import PropertiesOptions from "../pages/propertiesOptions/PropertiesOptions";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/destinations/:slug",
        element: <PropertiesOptions />,
      },
    ],
  },
]);
