import React, { useEffect, useState } from 'react'
import { FaPen, FaX } from 'react-icons/fa6'
import axiosInstance from '../../api/axiosinstance'
import { toast, ToastContainer } from 'react-toastify'
import { updateUserAPI } from '../../services/allApi'
import { useNavigate } from 'react-router-dom'


function Edit() {
  const [offcanvas,setOffCanvas] = useState(false)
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

  console.log(userDetails);
  console.log(existingPicture);
  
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
      const result = await updateUserAPI(id,reqBody)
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
      {/*button  */}
      <button onClick={()=>setOffCanvas(true)} className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'><FaPen className='me-2'/> Edit</button>
      {/* offcanvas */}
      {offcanvas && <div>
        <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
        <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
          {/* head */}
          <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>
            <h1>Update user profile</h1>
            <FaX onClick={()=>setOffCanvas(false)} />
          </div>
          {/* body */}
          <div className='flex justify-center items-center flex-col my-5'>
            {/* edit picture */}
            <label htmlFor="userProfile">
                <input type="file" onChange={e=>handleImageUpload(e)} id='userProfile' hidden />
                {
                  existingPicture=="" ?
                  <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} className='border border-gray-300 z-52' src={preview?preview:"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt="user" />
                  :
                  existingPicture.startsWith("https://lh3.googleusercontent.com/") ?
                  <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} className='border border-gray-300 z-52' src={preview?preview:existingPicture} alt="user" />
                  :
                  <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} className='border border-gray-300 z-52' src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="user" />
                  
                }

                <button className='bg-black text-white px-3 py-2 rounded z-53 fixed' style={{marginLeft:'50px',marginTop:'-15px'}}> <FaPen/> </button>
              </label>
              { !imgFileType && <div className='mt-5 text-yellow-500 text-sm'>*only accept image file</div>}
              
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" placeholder='Username' value={userDetails.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value})} className='w-full border border-gray-300 rounded p-2' />
              </div>
              
              {/* new Password */}
              <div className='mb-3 w-full px-5'>
                <input type="text" value={userDetails.password} placeholder='New Password' onChange={e=>setUserDetails({...userDetails,password:e.target.value})} className='w-full border border-gray-300 rounded p-2' />
              </div>
              
              {/* Confirm Password */}
              <div className='mb-3 w-full px-5'>
                <input type="text" value={userDetails.cPassword} onChange={e=>checkPswdMatch(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {!pswdType && <div className='mb-3 text-yellow-500 text-sm'>*Password and confirm password must be same</div>}
              {/* Bio */}
              <div className='mb-3 w-full px-5'>
                <input type="text" placeholder='Bio' value={userDetails.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})} className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* reset and update button */}
              <div className='flex justify-end w-full px-5 mt-5'>
                <button className='bg-yellow-600 text-white me-2 py-2 px-3 rounded' onClick={handleResetForm}>Reset</button>
                <button className='bg-green-600 text-white py-2 px-3 rounded' onClick={handleUpdateProfile}>Update</button>
              </div>
          </div>
        </div>
      </div>}
      {/* toast  */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default Edit
