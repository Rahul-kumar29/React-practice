import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './Layout'
import Test from './Test'
import App from './App'
import UserContextPorvider from './Context/userContextProvider'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Layout/>,
    children:[
     {
      path:'',
      element:<App/>
     },
     {
      path:'Test',
      element:<Test/>
     }

    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextPorvider>
      <RouterProvider router={router}/>
    </UserContextPorvider>
  </StrictMode>,
)
