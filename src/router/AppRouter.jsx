import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomepageLayout from './layouts/HomepageLayout'
// import Cars from './pages/Cars'
const Cars =lazy(()=> import ('./pages/Cars'))

import Landing from './pages/Landing'
// import MyBooking from './pages/MyBooking'
const MyBooking =lazy(()=> import ('./pages/MyBooking'))

import Notification from './pages/Notification'
// import Profile from './pages/Profile'
const Profile = lazy(() => import('./pages/Profile'))

import CarsLayout from './layouts/CarsLayout'
import CarDetails from './components/CarDetails'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Signup from './pages/Signup'



const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <HomepageLayout />,
      children: [
        {
          // path:'landing',
          index: true,
          element: <Landing />
        }, ,
        {
          path: 'cars',
          element: <CarsLayout />,
          children: [{
            index: true,
            element: <Cars />
          },
          {
            path: ':id',
            element: <CarDetails />
          }
          ]
        },
        {
          path: 'mybooking',
          element: <ProtectedRoute>
            <Suspense fallback={<h1>Loading</h1>}>
            <MyBooking />
            </Suspense>
          </ProtectedRoute>
        },
        {
          path: 'notification',
          element: <ProtectedRoute>
            <Notification />
          </ProtectedRoute>
        },
        {
          path: 'profile',
          element: <ProtectedRoute>
            <Suspense fallback={<h1>LOadinggg</h1>}>
            <Profile />
            </Suspense>
          </ProtectedRoute>
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: "signup",
          element: <Signup />
        }
      ]
    }
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter