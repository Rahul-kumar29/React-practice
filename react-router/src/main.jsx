import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './Layout'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import User from './Components/User/User'
import Github, { githubInfoLoader } from './Components/Github/Github'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Layout/>,
    children : [
      {
        path: "",
        element: <Home/>
      },
      {
        path: "about",
        element:<About/> 
      },
      {
        path: "contact",
        element:<Contact/> 
      },
       {
        loader : githubInfoLoader,
        path: "github",
        element:<Github/> 
      },
      {
        path: "user/:userId",
        element:<User/> 
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
