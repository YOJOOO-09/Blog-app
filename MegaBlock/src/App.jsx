import React, { useState, useEffect } from "react"
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appWrite/auth";
import { login, logout } from '../src/Store/authslice';
import  Footer  from "../src/Components/Footer/Footer"
import  Header  from "./Components/Header/Header";
import { Outlet } from "react-router-dom";

function App() {

  const [loading, setloading] = useState(true)
  const dispatch = useDispatch()

useEffect(() => {
  // Call your Appwrite wrapper to check if a user session exists
  authService.getCurrentUser()
    .then((userData) => {
      // If we get back user data → means user is logged in
      if (userData) {
        // Dispatch login action to update Redux store with this user info
        dispatch(login({ userData }))
      } else {
        // If no user session → dispatch logout to clear auth state in Redux
        dispatch(logout())
      }
    })
    // finally() runs no matter success or failure of the promise
    .finally(() => setloading(false)) // stop showing "loading" state
}, [])


return !loading ?  (
<div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
  <div className="w-full block">
  <Header/>
  <main>
    <Outlet/>
  </main>
  <Footer/>
  </div>
</div>
) : null
}

export default App
