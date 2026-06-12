import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Components/Home/Home";
import Layout from "./Components/Layout/Layout";
import Login from "./Components/Login/Login";
import Profile from "./Components/Profile/Profile";
import Register from "./Components/Register/Register";
import Notfound from "./Components/Notfound/Notfound";
import { CounterContextProvider } from "./Context/CounterContext";
import { UserContextProvider } from "./Context/UserContext";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import { PostContextProvider } from "./Context/PostContext";
  import { QueryClient ,QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Postdetails from "./Postdetails/Postdetails";
import toast, { Toaster } from 'react-hot-toast';
import GetNotifications from "./Components/GetNotifications/GetNotifications";
import Getallsugetion from "./Getallsugition/Getallsugetion";
import Getbookmarks from "./Getbookmarks/Getbookmarks";
import ChangePassword from "./ChangePassword/ChangePassword";



let query=new QueryClient();
export default function App() {

  let router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          path: "/",
          element:
          <ProtectedRoute>
            <Home />
            </ProtectedRoute>
          
        },
        {
          path: "/Login",
          element: <Login />
        },
        {
          path: "/Profile",
          element:
          
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        },
        {
          path: "/ChangePassword",
          element:
          
          <ProtectedRoute>
            <ChangePassword />
          </ProtectedRoute>
        },
         {
          path: "/postdetails/:id",
          element:
          
          <ProtectedRoute>
            <Postdetails />
          </ProtectedRoute>
        },
         {
          path: "/notifications",
          element:
          
          <ProtectedRoute>
            <GetNotifications />
          </ProtectedRoute>
        },
          {
          path: "/suggestions",
          element:
          
          <ProtectedRoute>
            <Getallsugetion />
          </ProtectedRoute>
        },
       
          {
          path: "/Getbookmarks",
          element:
          
          <ProtectedRoute>
            <Getbookmarks />
          </ProtectedRoute>
        },

        {
          path: "/Register",
          element: <Register />
        },
        {
          path: "*",
          element: <Notfound />
        },
      ]
    }
  ]);

  return (

    
  
   <UserContextProvider>
    <PostContextProvider>
         <CounterContextProvider>
         < QueryClientProvider client={query}>
          <RouterProvider router={router} />
          <Toaster />
          <ReactQueryDevtools />
          </QueryClientProvider>
         </CounterContextProvider>          
      
    </PostContextProvider>
   </UserContextProvider>
  
  );
}