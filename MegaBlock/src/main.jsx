import { StrictMode } from 'react'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from "../src/Store/Store.js"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthLayout, Post, Signup } from '../src/Components/index.js'
import Allpost from './pages/Allpost.jsx'

const root = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children: [
      {
        path: '/',
        element: <Home/>
      },
      {
        path:"login",
        element: (
          <AuthLayout authentaction= {false}>
          <Login/>
          </AuthLayout>
        ),
      },
       {
        path:"/signup",
        element: (
          <AuthLayout authentaction= {false}>
          <Signup/>
          </AuthLayout>
        ),
      },
      {
        path: '/all-posts',
        element: (
          <AuthLayout authentaction>
          {''}
          <Allpost/>
          </AuthLayout>
        ),

      },

        {
        path: '/add-posts',
        element: (
          <AuthLayout authentaction>
          {''}
          <Addpost/>
          </AuthLayout>
        ),

      },
      {
        path:'/edit-post/:slug',
        element: (
          <AuthLayout authentaction>
            {""}
            <EditPost />
          </AuthLayout>
        ),
      },
{
      path: "/post/:slug" ,
      element: <Post/>,
}

    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store ={store}>
   <RouterProvider router= {router}/>
    </Provider>
  </StrictMode>,
)
