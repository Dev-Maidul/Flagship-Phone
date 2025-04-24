import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";

import Layout from "../Pages/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Favorites from "../Pages/Favorites";
import PhoneDetails from '../Pages/PhoneDetails';
import Spinner from "../Components/Spinner";
export  const router = createBrowserRouter([
    {
      path: "/",
      Component:Layout,
      errorElement: <p>404 Error</p>,
      children:[
        {
            path: '/',
            Component:Home,
            hydrateFallbackElement: <Spinner></Spinner>,
            loader: ()=> fetch('../phones.json'),
        },
        {
          path: '/about',
          Component: About
        },
        {
          path: '/favorites',
          Component: Favorites
        },
        {
          path: 'phoneDetails/:id',
          hydrateFallbackElement: <Spinner></Spinner>,
            loader: ()=> fetch('../phones.json'),
          Component: PhoneDetails,
        }
      ]
    },
  ]);