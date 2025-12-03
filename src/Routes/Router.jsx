import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import NewsDetails from "../Pages/ServicesDetails";
import PrivateRoute from "../Provider/PrivateRoute";
import ServicesDetails from "../Pages/ServicesDetails";
import Loading from "../Pages/Loading";
import ServiceCard from "../Component/ServiceCard";
import Services from "../Pages/Services";
import MyProfile from "../Pages/MyProfile";
import Faq from "../Pages/Faq";
import Contact from "../Pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/faq",
        Component: Faq,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/service-details/:id",
        element: (
          <PrivateRoute>
            <ServicesDetails></ServicesDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/CardData.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/services",
        element: <Services></Services>,
        loader: () => fetch("/CardData.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/myprofile",

        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
