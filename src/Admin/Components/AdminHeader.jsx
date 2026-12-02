import React, { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { routeGuardContext } from '../../ContextAPI/RouteGuard'

function AdminHeader() {

  const navigate = useNavigate()
  const {role,setRole,authorizedUser,setAuthorizedUser} = useContext(routeGuardContext)

  const logOut=()=>{
    sessionStorage.clear()
    setAuthorizedUser(false)
    navigate('/')
  }

  return (
    <>
      {/*Header Top  */}
      <div className='flex justify-between items-center p-3 md:px-20'>
        {/* logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://cdn-icons-png.flaticon.com/512/207/207114.png" alt="logo" />
          <h1 className='text-2xl font-bold ms-2'>BOOK STORE</h1>
        </div>
        {/* logout */}
        <button onClick={logOut} className='flex items-center px-3 py-2 bg-black text-white rounded border border-black hover:bg-white hover:text-black'>logout<FaPowerOff className='ms-2' /></button>
      </div>
      {/* Header marquee */}
      <div className='w-full p-3 bg-black text-white'>
        <marquee>Welcome Admin, Your all set to manage and monitor the system. Let's get into work !!! </marquee>
      </div>
    </>
  )
}

export default AdminHeader
