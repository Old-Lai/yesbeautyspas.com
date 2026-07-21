import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Root, Home, Services, Facial, Headspa, Lahes, Message, NotFound } from "./pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/facial",
        element: <Facial />,
      },
      {
        path: "/headspa",
        element: <Headspa />,
      },
      {
        path: "/lashes",
        element: <Lahes />,
      },
      {
        path: "/massage",
        element: <Message />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
