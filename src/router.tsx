import {createBrowserRouter} from "react-router-dom"
import Layout from "./layouts/Layout"
import Products, {loader as productsLoader, action as changeAvailabilityAction} from "./views/Products"
import NewProduct, {action as newProdutAction} from "./views/NewProduct"
import EditProduct, {loader as editProductLoader, action as editProductAction} from "./views/EditProduct"
import { action as deleteProductsAction} from "./components/ProductDetails"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />,
                loader: productsLoader,
                action: changeAvailabilityAction
            },
            {
                path: "products/new",
                element: <NewProduct />,
                action: newProdutAction
            },
            {
                path:"products/:id/edit", //ROA Pattern - Resource-Oriented Design
                element: <EditProduct />,
                loader: editProductLoader,
                action: editProductAction
            },
            {
                path:"products/:id/delete",
                action: deleteProductsAction
            }
        ]
    }
])