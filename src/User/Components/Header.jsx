import React, { useContext, useEffect, useState } from 'react'
import { SlSocialInstagram, SlSocialTwitter, SlSocialFacebook   } from "react-icons/sl";
import { Link, useNavigate } from 'react-router-dom';
import { FaRegUser } from "react-icons/fa6";
import { GoGear } from "react-icons/go";
import { AiOutlinePoweroff } from "react-icons/ai";
import { HiBars4 } from "react-icons/hi2";
import axiosInstance from '../../api/axiosinstance';
import { routeGuardContext } from '../../ContextAPI/RouteGuard';


function Header() {
  const [token,setToken] = useState('')
  const [dropdown,setDropdown] = useState(false)
  const [toggle,setToggle] = useState(false)
  const [dp,setDp] = useState('')
  const [userId,setUserId] = useState('')
  const {role,setRole,authorizedUser,setAuthorizedUser} = useContext(routeGuardContext)
  const navigate = useNavigate()

  useEffect(()=>{
    if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
      const userToken = sessionStorage.getItem("token")
      const user = JSON.parse(sessionStorage.getItem("user"))
      setToken(userToken)
      setDp(user.profilePic)
      setUserId(user._id)
      
    }
  },[token])

  const logOut=()=>{
    sessionStorage.clear()
    setAuthorizedUser(false)
    setToggle(false)
    setToken("")
    setDp("")
    setDropdown(false)
    navigate('/')
  }

  return (
    <>
      {/* Header top Part */}
      <div className='grid grid-cols-3 p-3'>
        {/* logo */}
        <div className='flex items-center'>
          <img width={'50px'} src="https://cdn-icons-png.flaticon.com/512/207/207114.png" alt="logo" />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>BOOK STORE</h1>
        </div>
        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold '>BOOK STORE</h1>
        </div>
        {/* Login */}
        <div className='md:flex items-center justify-end hidden'>
          <SlSocialInstagram />
          <SlSocialTwitter className='mx-3' />
          <SlSocialFacebook />

          {/* Login Link / profile icon Block */}

         { !token ? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white' > <FaRegUser className='me-1' />Login</Link>
          :
          <div>
            {/* Profile Icon */}
            <button onClick={() => setDropdown(!dropdown) } className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
              <img width={'40px'} src={dp=='' ? "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" : dp.startsWith("https://lh3.googleusercontent.com/") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}` } alt="profile" />
            </button>
            {/* dropdown menu */}
            {dropdown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'> 
              {/* Profile Link */}
              <Link to={`/profile/${userId}`} className='flex items-center text0gray-100 text-sm px-3 py-2' > <GoGear className='me-1' /> Profile </Link>
              {/* Logout Button */}
              <button className='flex items-center text-gray-600 text-sm px-3 py-2 ' onClick={logOut} ><AiOutlinePoweroff className='me-1' /> Logout</button>
            </div>}
          </div>}
        </div>
      </div>
      {/* Navigation Part */}
      <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>
        {/* menu & login @ small screen */}
        <div className='flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden'>
          <button onClick={() => setToggle(!toggle)} ><HiBars4 /></button>
          {/* Login Link / profile icon Block */}

         { !token ? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white' > <FaRegUser className='me-1' />Login</Link>
          :
          <div>
            {/* Profile Icon */}
            <button onClick={() => setDropdown(!dropdown) } className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
              <img width={'40px'} src={dp=='' ? "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" : dp.startsWith("https://lh3.googleusercontent.com/") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}` } alt="profile" />
            </button>
            {/* dropdown menu */}
            {dropdown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'> 
              {/* Profile Link */}
              <Link to={`/profile/${userId}`} className='flex items-center text0gray-100 text-sm px-3 py-2' > <GoGear className='me-1' /> Profile </Link>
              {/* Logout Button */}
              <button className='flex items-center text-gray-600 text-sm px-3 py-2 ' onClick={logOut} ><AiOutlinePoweroff className='me-1' /> Logout</button>
            </div>}
          </div>}
        </div>
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden'}>
            <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>Home</Link></li>
            <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>Books</Link></li>
            <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>Contact</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Header
