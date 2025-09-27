import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import './App.css'
import Navbar from "./components/Navbar";
import Pastes from "./components/Pastes";
import ViewPastes from "./components/ViewPastes";
import Home from "./components/Home";

const router = createBrowserRouter(
  [
    {
      path: '/',
      element:
      <div>
        <Navbar/>
        <Home/>
      </div> 
    },
    {
      path: '/pastes',
      element: 
      <div>
        <Navbar/>
        <Pastes/>
      </div>
    },
    {
      path: '/pastes/:id',
      element: 
      <div>
        <Navbar/>
        <ViewPastes/>
      </div>
    }
  ]
)

function App() {

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
