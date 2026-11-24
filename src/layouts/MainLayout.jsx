import {Outlet} from 'react-router'
import Navbar from '../components/Navbar'
import { ToastContainer, toast } from 'react-toastify' 

const MainLayout = () => {
  return (
    <>
        <Navbar/>
        <Outlet/>
        <ToastContainer/>
    </>
  )
}

export default MainLayout