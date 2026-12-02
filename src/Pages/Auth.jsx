import React, { useContext, useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allApi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routeGuardContext } from '../ContextAPI/RouteGuard';



function Auth({ insideRegister }) {

  const [togglePassword, setTogglePassword] = useState(false)
  const navigate = useNavigate()
  const {role,setRole,authorizedUser,setAuthorizedUser} = useContext(routeGuardContext)

  const formik = useFormik({
    initialValues: {
      username: 'Demo',
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "must be atleast three characters").required("username required"),
      email: Yup.string().email("invalid email").required("email required"),
      password: Yup.string().required("password required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        console.log("register api call");
        handleRegister(values)
      } else {
        console.log("login api call");
        handleLogin(values)
      }
      resetForm()
    }
  })

  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result);
    if (result.status == 201) {
      toast.success("User Registered")
      navigate('/login')
    } else {
      toast.error(result.response)
    }
  }

  const handleLogin = async (userData) => {
    const result = await loginAPI(userData)
    // console.log(result);
    if (result.status == 200) {
      toast.success("Login Successful")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      setAuthorizedUser(true)
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin/dashboard')
          setRole("admin")
        } else {
          navigate('/')
          setRole("user")
        }
      }, 1200)
    } else {
      toast.error(result.response)
    }

  }

  const handleGoogleLogin = async (credentialResponse) => {
    console.log("inside Google login");
    // console.log(credentialResponse);
    const {email,name,picture} = jwtDecode(credentialResponse.credential)
    // console.log(email,name,picture);
    // api call
    const result = await googleLoginAPI({email,username:name,password:"googleps",profilePic:picture})  
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Successful")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      setAuthorizedUser(true)
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin/dashboard')
          setRole("admin")
        } else {
          navigate('/')
          setRole("user")
        }
      }, 1200)
    } else {
      toast.error(result.response)
    }
    
  }

  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center bg-[url(./landing.jpg)] bg-cover bg-center text-white'>
        <div className='p-10'>
          <h1 className='text-center font-bold text-3xl'>Book Store</h1>
          <div style={{ width: '400px' }} className='bg-black text-white p-5 flex justify-center items-center flex-col my-5' >
            <div style={{ width: '80px', height: '80px', borderRadius: "50%" }} className='border mb-5 flex justify-center items-center'>
              <FaUser className='text-3xl' />
            </div>
            <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>
            <form className='my-5 w-full' onSubmit={formik.handleSubmit} >

              {/* username */}
              {insideRegister && <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' placeholder='Username' />
                <div className="mb-3 text-xs text-yellow-400">{formik.errors.username}</div>
              </>}

              {/* email */}
              <input type="text" name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mb-3 text-black' placeholder='E-mail' />
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.email}</div>

              {/* Password */}
              <div className="flex items-center">
                <input value={formik.values.password} onChange={formik.handleChange} name='password' className='bg-white p-2 w-full rounded mb-3 text-black' placeholder='Password' type={togglePassword ? "text" : "password"} />
                {togglePassword ? <FaEyeSlash onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '-20px', marginLeft: '-30px' }} />
                  :
                  <FaEye onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '-20px', marginLeft: '-30px' }} />}
              </div>

              <div className="mb-3 text-xs text-yellow-400">{formik.errors.password}</div>

              {/* Forgot Password */}
              <div className='flex justify-between mb-5'>
                <p className='text-xs text-orange-300'>*Never share your password with others</p>
                {!insideRegister && <button className='text-xs underline cursor-pointer'>Forget Password</button>}
              </div>

              {/* login / register button */}
              <div className='text-center'>
                {insideRegister ? <button type='submit' className='bg-green-700 p-2 w-full rounded cursor-pointer'>Register</button> :
                  <button type='submit' className='bg-green-700 p-2 w-full rounded cursor-pointer '>Login</button>}
              </div>

              {/* Google Authentication */}
              {!insideRegister && <div className='my-5 text-center'>
                <p>--------------- or --------------</p>
                <div className='mt-2 flex justify-center items-center w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
              </div>}

              {/* new / already exist user */}
              <div className='my-5 text-center'>
                {insideRegister ? <p className='text-blue-500'>Existing User? <Link to={'/login'} className='underline ms-5'>Login</Link></p> :
                  <p className='text-blue-500'>New User? <Link to={'/register'} className='underline ms-5'>Register</Link></p>}
              </div>
            </form>
          </div>
        </div>
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </div>
    </>
  )
}

export default Auth
