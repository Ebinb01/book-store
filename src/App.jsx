
import './App.css'
//user
import Home from './User/Pages/Home'
import Contact from './User/Pages/Contact'
import Books from './User/Pages/Books'
import Profile from './User/Pages/Profile'
import View from './User/Pages/View'
import PaymentSuccess from './User/Pages/PaymentSuccess'
import PaymentError from './User/Pages/PaymentError'

// admin
import AdminDashbard from './Admin/Pages/AdminDashboard'
import AdminResources from './Admin/Pages/AdminResources'
import AdminSettings from './Admin/Pages/AdminSettings'

//guest
import Auth from './Pages/Auth'
import Pnf from './Pages/Pnf'


import Preloader from './Components/Preloader'
import { useContext, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { routeGuardContext } from './ContextAPI/RouteGuard'

function App() {
  const [isLoading, setIsloading] = useState(true)
  const { role } = useContext(routeGuardContext)

  setTimeout(() => {
    setIsloading(false)
  }, 5000);


  return (
    <>
      <Routes>
        <Route path='/' element={isLoading ? <Preloader /> : <Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister />} />

        {
          role == 'user' &&
          <>
            <Route path='/profile/:id' element={<Profile />} />
            <Route path='/books/:id' element={<View />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-failed' element={<PaymentError />} />
          </>
        }

        {
          role == "admin" &&
          <>
            <Route path='/admin/dashboard' element={isLoading ? <Preloader /> : <AdminDashbard />} />
            <Route path='/admin/resources' element={<AdminResources />} />
            <Route path='/admin/settings' element={<AdminSettings />} />
          </>
        }
        
      </Routes>

    </>
  )
}

export default App
