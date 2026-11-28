import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router'
import Home from '../components/Home'
import About from '../components/About'

function App() {
  const reactobj=createBrowserRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/home',
      element:<Home/>
    }
    ,{
      path:'/about',
      element:<About/>
    }
  ])
  return (
    <div>
      <RouterProvider router={reactobj}/>
    </div>
  )
}

export default App



