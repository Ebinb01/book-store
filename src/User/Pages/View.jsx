import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaBackward, FaCamera, FaEye } from 'react-icons/fa6'
import { Link, useParams } from 'react-router-dom'
import { buyBookAPI, viewBookAPI } from '../../services/allApi'
import axiosInstance from '../../api/axiosinstance'
import {loadStripe} from '@stripe/stripe-js';

function View() {
  
  const {id} = useParams()
  const [book,setBook]=useState({})
  const [modal,setModal] = useState(false)
  

  const handleView = async()=>{
    const result = await viewBookAPI(id)
    if (result.status==200) {
      setBook(result.data)
    }
  }

  useEffect(()=>{
    handleView()
  },[])

  const makePayment=async()=>{
    // load stripe
    const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PK);
    // console.log(stripe);
    const result = await buyBookAPI(id) 
    // console.log(result);
    const {checkout} = result.data
    window.location.href = checkout
    
    
    
  }

  return (
    <>
      <Header/>
      <div className='md:m-10 m-5'>
        <div className='border p-5 shadow border-gray-200'>
          <div className='md:grid grid-cols-4 gap-x-10'>
            {/* image */}
            <div className='col-span-1'>
              <img className='w-full' src={book.imageURL} alt="book" />
            </div>
            {/* book details */}
            <div className='col-span-3'>
              <div className='flex justify-between mt-5 md:mt-0'>
                <h3 className='text-4xl font-bold'>{book.title}</h3>
                <button className='text-gray-400' onClick={()=>setModal(true)} > <FaEye/> </button>
              </div>
              <h2 className='text-blue-700 font-bold text-xl my-5'>{book.author}</h2>
              <div className='md:grid grid-cols-3 gap-5 my-10'>
                <p className='font-bold'>Publisher : {book.publisher}</p>
                <p className='font-bold'>Language : {book.language}</p>
                <p className='font-bold'>No. of Pages : {book.pages}</p>
                <p className='font-bold'>Category : {book.category}</p>
                <p className='font-bold'>ISBN : {book.isbn}</p>
                <p className='font-bold'>Original Price : {book.price}</p>
                <p className='font-bold'>Seller : {book.sellerMail}</p>
              </div>
              <div className='md:my-10 my-4'>
                <h4 className='font-bold text-lg'>Abstract : {book.abstract}</h4>
              </div>
              <div className='flex justify-end'>
                <Link to={'/books'} className='bg-blue-900 text-white p-2 font-black flex items-center'> <FaBackward className='me-2'/> Back </Link>
                <button onClick={makePayment} className='bg-green-900 text-white p-2 font-black ms-5 '>Buy  ${book.discountPrice}</button>
              </div>
            </div>
          </div>
        </div>
        
        {
          modal &&
            <div className='relative z-10 overflow-y-auto' onClick={()=>setModal(false)}>
                <div className="bg-gray-500/75 fixed inset-0">
                  <div className="flex justify-center items-center min-h-screen">
                    <div className="bg-white rounded-2xl md:w-250 w-100">
                      {/* modal title */}
                      <div className="bg-black text-white p-3">
                        <h3>Book Images</h3>
                      </div>
                      {/* {/ modal body /} */}
                      <div className="relative p-5">
                        <p className="text-blue-500 flex items-center"> <FaCamera className='me-2'/> Camera clicks of the book </p>
                        <div className="md:flex flex-wrap my-4">
                          {/* {/ duplicate image /} */}
                            {
                              book?.uploadImages?.length>0 ? 
                                book?.uploadImages?.map(filename=>(
                                  <img className='md:w-75 w-25 md:me-2 mb-3 md:mt-0' src={`${axiosInstance.defaults.baseURL}/uploads/${filename}`} alt="book" />
                                )) :
                              <div className='my-5 font-semibold'>Images not Available...</div>
                            }  
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
        }

      </div>
    </>
  )
}

export default View
