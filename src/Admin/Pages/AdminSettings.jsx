import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { FaPen } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { updateAdminAPI } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import axiosInstance from '../../api/axiosinstance'


function AdminSettings() {
  const navigate = useNavigate()

  const [userDetails,setUserDetails] = useState({
    username:"",password:"",cPassword:"",profilePic:"",bio:"",role:"",id:""
  })
  const [existingPicture,setExistingPicture] = useState("")
  const [preview,setPreview] = useState("")
  const [imgFileType,setImgFileType] = useState(false)
  const [pswdType,setPswdType] = useState(true)

  useEffect(()=>{
      if (sessionStorage.getItem("user")) {
        const user = JSON.parse(sessionStorage.getItem("user"))
        setUserDetails({...userDetails,username:user.username,bio:user.bio,role:user.role,id:user._id})
        setExistingPicture(user.profilePic)
      }
    },[])

  // file upload
  const handleImageUpload=(e)=>{
    // console.log(e.target.files[0]);
    const imgFile = e.target.files[0]
    if (imgFile.type.startsWith('image/')) {
      setUserDetails({...userDetails,profilePic:e.target.files[0]})
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgFileType(true)
    } else {
      setImgFileType(false)
    }
  }

  // password match
  const checkPswdMatch=(data)=>{
    setUserDetails({...userDetails,cPassword:data})
    userDetails.password == data ? setPswdType(true) : setPswdType(false)
  }

  // reset form
  const handleResetForm=()=>{
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({...userDetails,username:user.username,bio:user.bio,role:user.role,id:user._id,password:"",cPassword:"",profilePic:""})
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgFileType(false)
    setPswdType(true)
  }

  // update profile
    const handleUpdateProfile=async()=>{
      const {username,password,cPassword,profilePic,bio,role,id} = userDetails
  
      if (!username || !password || !cPassword || !bio) {
        toast.info("Please complete missing fields")
      } else if(pswdType) {
        const reqBody = new FormData()
        for (let key in userDetails) {
          if (key != "profilePic"){
            reqBody.append(key,userDetails[key])
          } else {
            preview ? reqBody.append("profilePic",profilePic) : reqBody.append("profilePic",existingPicture)
          }
        }
        // api call
        const result = await updateAdminAPI(id,reqBody)
        console.log(result);
        if (result.status==200) {
          toast.success("profile updated")
          setTimeout(()=>{
            sessionStorage.clear()
            navigate('/login')
          },2500)
        }
      }
    }



  return (
    <>
      <AdminHeader/> 
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar/>
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>
          <div className='md:grid grid-cols-2 items-center'>
            {/* text part */}
            <div>
              <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>
              <p className='text-justify'>This is your personal administration space where you can manage your account details, system preferences, and platform roles with ease. From here, you can update essential information such as your username, password, contact details, and notification preferences — ensuring your access remains secure and personalized.</p>
              <h4 className='text-lg my-5 font-medium'>🔧 What You Can Manage in This Section:</h4>
              <ul>
                <li>✏️ Update personal details (name, email, role, profile picture)</li>
                <li>🔐 Change or reset your password</li>
                <li>📢 Configure notification and alert preferences</li>
                <li>👥 Manage permissions based on assigned access level</li>
                <li>🧩 Customize dashboard visibility and layout</li>
              </ul>
              <p className='my-5 text-justify'>Your profile settings help ensure your administrative tools work the way you need them to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly. Continue managing, updating, and improving the system — one step at a time. 🚀📚</p>
            </div>
            {/* edit form */}
            <div className='flex justify-center items-center flex-col m-10 bg-blue-100 p-5 rounded'>
              {/* edit picture */}
            <label htmlFor="userProfile">
                <input type="file" onChange={e=>handleImageUpload(e)} id='userProfile' hidden />
                  {
                    existingPicture=="" ?
                    <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} className='border border-gray-300 z-52' src={preview ? preview : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt="admin" />
                    :
                    <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} className='border border-gray-300 z-52' src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="admin" />
                  }
                  <button className='bg-black text-white px-3 py-2 rounded z-53' style={{marginLeft:'120px',marginTop:'-15px'}}> <FaPen/> </button>
              </label>
              <div className='mt-5 text-yellow-500 text-sm'>*only accept image file</div>
              
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" placeholder='Username' onChange={e=>setUserDetails({...userDetails,username:e.target.value})} value={userDetails.username} className='w-full border border-gray-300 rounded p-2' />
              </div>
              
              {/* new Password */}
              <div className='mb-3 w-full px-5'>
                <input type="text" placeholder='New Password' onChange={e=>setUserDetails({...userDetails,password:e.target.value})} value={userDetails.password}  className='w-full border border-gray-300 rounded p-2' />
              </div>
              
              {/* Confirm Password */}
              <div className='mb-3 w-full px-5'>
                <input type="text" placeholder='Confirm Password' onChange={e=>checkPswdMatch(e.target.value)} value={userDetails.cPassword} className='w-full border border-gray-300 rounded p-2' />
              </div>
              {!pswdType && <div className='mb-3 text-yellow-500 text-sm'>*Password and confirm password must be same</div>}
              {/* Bio */}
              <div className='mb-3 w-full px-5'>
                <input type="text" placeholder='Bio' onChange={e=>setUserDetails({...userDetails,bio:e.target.value})} value={userDetails.bio} className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* reset and update button */}
              <div className='flex justify-end w-full px-5 mt-5'>
                <button className='bg-yellow-600 text-white me-2 py-2 px-3 rounded' onClick={handleResetForm}>Reset</button>
                <button className='bg-green-600 text-white py-2 px-3 rounded' onClick={handleUpdateProfile} >Update</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* toast  */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default AdminSettings
