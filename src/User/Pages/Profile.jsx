import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaCircleCheck } from 'react-icons/fa6'
import Edit from '../Components/Edit'
import Purchase from '../Components/Purchase'
import UploadBook from '../Components/UploadBook'
import SellBookStatus from '../Components/SellBookStatus'
import axiosInstance from '../../api/axiosinstance'

function Profile() {
  const[tab,setTab] = useState(1)
  const [username,setUsername] = useState('')
  const [bio,setBio] = useState('')
  const [dp,setDp] = useState('')
  const [userId,setUserId] = useState('')

  useEffect(()=>{
    if(sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setDp(user.profilePic)
      setUserId(user._id)
      setUsername(user.username)
      setBio(user.bio)
    }
  },[])

  return (
    <>
      <Header/>
      <div style={{height:'200px'}} className='bg-black'>
      </div>
      <div style={{width:'230px',height:'230px',borderRadius:'50%',marginTop:'-130px',marginLeft:'70px'}} className=' bg-white p-3'>
        <img src={dp=='' ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" : dp.startsWith("https://lh3.googleusercontent.com/") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}` } alt="user" style={{width:'200px',height:'200px',borderRadius:'50%'}} />
      </div>
      <div className='md:flex justify-between px-20 mt-5'>
        <div className='flex items-center'>
          <h1 className='font-black md:text-3xl text-2xl'>{username}</h1>
          <FaCircleCheck className='text-blue-400 ms-3' />
        </div>
        <Edit/>
      </div>
      <p className='text-xl font-bold px-20 mt-5'> ✨ {bio}</p>
      <p className='text-justify md:px-20 px-5 my-5'>
        This is your personal space where you can manage your account, explore your reading activity, track your orders, and save books you love. Whether you're building a wishlist, discovering new arrivals, or reviewing your recent purchases, this page keeps everything organized and easy to access. Your reading journey continues here — enjoy exploring, discovering, and collecting stories that inspire you.
      </p>
      <div className='md:px-40'>
        {/* tabs */}
        <div className='flex justify-center items-center my-8 font-medium text-lg'>
          <p onClick={()=>setTab(1)} className={tab==1 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'} >
            Upload Book
          </p>
          <p onClick={()=>setTab(2)} className={tab==2 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'} >
            Upload Book Status
          </p>
          <p onClick={()=>setTab(3)} className={tab==3 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'} >
            Purchase History
          </p>
        </div>
        {/* tab contents */}
        {tab==1 && 
          <div><UploadBook/></div>
        }
        {tab==2 && 
          <div><SellBookStatus/></div>
        }
        {tab==3 &&
          <div><Purchase/></div>
        }
      </div>
    </>
  )
}

export default Profile
