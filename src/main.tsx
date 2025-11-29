import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StrictMode } from 'react';
import Auth from './Pages/Auth/Auth';
import Login from './Pages/Auth/Login/Login';
import Register from './Pages/Auth/Register/Register';
import Root from './Pages/Root/Root';
import ListProducts from './Pages/Products/ListProducts';
import axios from 'axios';
import ShowProduct from './Pages/Products/ShowProduct';
import AddProduct from './Pages/Products/AddProduct';
import EditProduct from './Pages/Products/EditProduct';

const productLoader = async () => {
  try {
    const token = localStorage.getItem("token")    
    if (!token) {
      console.log("No token found")
      return []
    }
    const response = await axios.get("https://dashboard-i552.onrender.com/api/items", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      return response.data
  } catch (error) {
    console.error("Error:", error)
    return []
  }
}



const routers = createBrowserRouter([
  {
    path: '/',
    element: <Auth />,
    children: [
      {
        path: '',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      }
    ]
  },
  {
    path: '/dashboard',
    element: <Root />,
    children: [
      {
        path: '',
        loader: productLoader,
        element: <ListProducts />,
      },
      {
        path: 'products/:id/edit',
        element: <EditProduct />,
      },
      {
        path: 'products/:id',
        element: <ShowProduct />,
      },
      {
        path: 'products/add',
        element: <AddProduct />,
      },
    ]
  },
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routers} />
  </StrictMode>
)
