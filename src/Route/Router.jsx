import React from "react";
import { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";
// import ProtectedRoute from "../Components/Authentication/ProtectedRoute";
import Homelayout from "../Component";
import AuthLayout from "../Layout.jsx/AuthLayout";
import Register from "../Component/Auth/registration";
import Login from "../Component/Auth/login";


const Loader = (Component) => (props) =>
(
  <Suspense fallback={<div>Loading...</div>}>
    <Component {...props} />
  </Suspense>
);


 const AddProduct = Loader(lazy(() => import("../Component/Products/AddProduct")));
 const ProductList = Loader(lazy(() => import("../Component/Products/ProductList")));
 const ProductDetails = Loader(lazy(() => import("../Component/Products/ProductDetails")));


function Router() {
  let element = useRoutes([
    {
      element: <AuthLayout />,
      children: [
        { path: "/", element: <Homelayout /> },
        { path: "/login", element: <Login /> },
        { path: "/registration", element: <Register /> },
        { path: "/add-product", element: < AddProduct/> },
        { path: "/products_list", element: < ProductList/> },
        { path: "/product_details/:id", element: < ProductDetails/> },
      ],
    },
  ]);

  return element;
}

export default Router;
