import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import ProtectedRoute from "./Protect Route/ProtectedRoute";
import Faq from "./Pages/FAQ";
import ShippingInfo from "./Pages/ShippingInfo";
import ReturnPolicy from "./Pages/ReturnPolicy";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import SingleProductPage from "./Pages/SingleProductPage";
import Login from "./Pages/Login";
import WislistsPage from "./Pages/WislistsPage";

const router =  createBrowserRouter([
  {
    element:<Layout/>,
    path:"/",
    children:[
      {
        element:<Home/>,
        path:"/" , 
      },
      
      {
        element: <ProtectedRoute />,
        children: [
             {
            element: <Shop />,
            path: "shop",
          },
          {
            element: <SingleProductPage/>,
            path: "/product/:id",
          },
        ],
      },
    
      {
        element:<Contact/>,
        path:"/contact" , 
      },
      {
        element:<About/>,
        path:"/about" , 
      },
      {
        element:<Faq/>,
        path:"/faq" , 
      },
      {
        element:<ShippingInfo/>,
        path:"/shipping" , 
      },
      {
        element:<ReturnPolicy/>,
        path:"/returns-policy" , 
      },
      {
        element:<PrivacyPolicy/>,
        path:"/privacy-policy" , 
      },
      {
        element:<Login/>,
        path:"/login" , 
      },
      {
        element:<WislistsPage/>,
        path:"/WislistsPage" , 
      },
    ]
  }
]) 

const App = () => {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}
export default App;
