import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../HomeLayout/HomeLayout";
import ErrorPage from "../ErrorPage/ErrorPage";
import Home from "../Pages/Home";
import AuthLayout from "../HomeLayout/AuthLayout";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import PrivateRoute from "./PrivateRoute";
import Profile from "../Pages/Profile";
import ServicesPage from "../Pages/ServicesPage";
import SingleService from "../Components/SingleService";

const router = createBrowserRouter([
  // Home Layout
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "services",
        Component: ServicesPage,
      },
      {
        path: "myProfile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "service/:id",
        loader: async () => {
          const res = await fetch("/pet-blog.json");
          return res.json();
        },

        element: (
          <PrivateRoute>
            <SingleService />
          </PrivateRoute>
        ),
      },
    ],
  },
  // Auth Layout
  {
    path: "/auth",
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Register />,
      },
    ],
  },
]);

export default router;
