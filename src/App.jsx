import React from 'react';
import Navbar from './assets/Navbar';



import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom"



const router = createBrowserRouter([{
  path: '/', 
  element: <Navbar/>
} ])






const App = () => {
  
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
