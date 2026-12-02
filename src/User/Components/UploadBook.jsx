import React, { useEffect, useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import { addBookAPI, generateBookAPI } from '../../services/allApi';
import useDebounce from '../../Hooks/UseDebounce';

function UploadBook() {

  const [bookDetails,setBokDetails] = useState({
    title:"", author:"", pages:"", imageURL:"", price:"", discountPrice:"", abstract:"", publisher:"", isbn:"", language:"", category:"", uploadImages:[]
  })
  console.log(bookDetails);
  
  const [preview,setPreview] = useState("")
  const [previewList,setPreviewList] = useState([])
  const debounceTitle = useDebounce(bookDetails.title,10000)

  useEffect(()=>{
    if(debounceTitle) {
      console.log("gemini api");
      generateBookAbstract()
    }
  },[debounceTitle])

  // generate book abstract
  const generateBookAbstract = async ()=>{
    const result = await generateBookAPI(debounceTitle)
    // console.log(result);
    setBokDetails({...bookDetails, abstract: result.data.content})
  }

  // image upload
  const handleImageUpload=(e)=>{
    const imgFile = e.target.files[0]
    const uploadImageArray = bookDetails.uploadImages
    uploadImageArray.push(imgFile)
    setBokDetails({...bookDetails,uploadImages:uploadImageArray})
    const url = URL.createObjectURL(imgFile)
    setPreview(url)
    const demoPreviewList = previewList
    demoPreviewList.push(url)
    setPreviewList(demoPreviewList)
  }

  // reset form
  const handleReset=()=>{
    setBokDetails({title:"", author:"", pages:"", imageURL:"", price:"", discountPrice:"", abstract:"", publisher:"", isbn:"", language:"", category:"", uploadImages:[]})
    setPreview("")
    setPreviewList([])
  }

  // submit form
  const handleAddBook= async()=>{
    const {title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages} = bookDetails

    if ( !title || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length==0) {
      toast.info("please fill missing fields")
    } else {
      // api call

      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key,bookDetails[key])
        } else {
          bookDetails.uploadImages.forEach(imgFile=>{
            reqBody.append("uploadImages",imgFile)
          })
        }
      }
      const result = await addBookAPI(reqBody)
      // console.log(result);
      if (result.status==201) {
        toast.success("Book added Successfully")
      } else {
        toast.error(result.response)
      }
      handleReset()
    }
  }


  return (
    <>
      <div className='p-10 my-20 mx-5 bg-gray-200'>
        <h1 className='text-center text-3xl font-medium '>
          Upload Book Details
        </h1>
        <div className='md:grid grid-cols-2 mt-10 w-full'>
          <div className='px-3'>
            <div className='mb-3'>
              <input value={bookDetails.title} onChange={e=>setBokDetails({...bookDetails,title:e.target.value})} type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.author} onChange={e=>setBokDetails({...bookDetails,author:e.target.value})} type="text" placeholder='Author' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.imageURL} onChange={e=>setBokDetails({...bookDetails,imageURL:e.target.value})} type="text" placeholder='Book Cover Image Url' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.pages} onChange={e=>setBokDetails({...bookDetails,pages:e.target.value})} type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.price} onChange={e=>setBokDetails({...bookDetails,price:e.target.value})} type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.discountPrice} onChange={e=>setBokDetails({...bookDetails,discountPrice:e.target.value})} type="text" placeholder='Discount Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <textarea value={bookDetails.abstract} onChange={e=>setBokDetails({...bookDetails,abstract:e.target.value})} rows={'5'} type="text" placeholder='Abstract' className='w-full p-2 rounded bg-white' />
            </div>
          </div>

          <div className='px-3'>
            <div className='mb-3'>
              <input value={bookDetails.publisher} onChange={e=>setBokDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.isbn} onChange={e=>setBokDetails({...bookDetails,isbn:e.target.value})} type="text" placeholder='ISBN' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.language} onChange={e=>setBokDetails({...bookDetails,language:e.target.value})} type="text" placeholder='Language' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.category} onChange={e=>setBokDetails({...bookDetails,category:e.target.value})} type="text" placeholder='Category' className='w-full p-2 rounded bg-white' />
            </div>
            {/* Upload Book Image */}
            <div className='mb-3 flex justify-center items-center mt-10 '>
              <label htmlFor="bookImages">
                <input onChange={e=>handleImageUpload(e)} type="file" id='bookImages' hidden />
                <img width={'200px'} height={'200px'} src={preview?preview:"https://cdn-icons-png.flaticon.com/512/338/338864.png"} alt="Book File Not Found" />
              </label>
            </div>

            {/* display uploaded images */}
            {
              preview &&
              <div className='flex justify-center items-center'>
                {
                  previewList?.map((imageURL,index)=>(
                    <img key={`${imageURL}-${index}`} width={'70px'} height={'70px'} className='mx-2' src={imageURL} alt="book image not found" />
                  ))
                }
                {
                  previewList.length<3 && 
                  <label htmlFor="bookImages">
                    <input onChange={e=>handleImageUpload(e)} type="file" id='bookImages' hidden />
                    <FaPlus className='text-3xl ms-2' />
                  </label>  
                }           
              </div>
            }

          </div>
        </div>
        {/* reset and add button */}
        <div className='flex md:justify-end justify-center w-full p-3 mt-8'>
          <button className='bg-gray-600 me-2 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white' onClick={handleReset}>
            RESET
          </button>
          <button className='bg-blue-600 text-white py-2 px-3 rounded hover:text-blue-600 hover:bg-white cursor-pointer' onClick={handleAddBook}>
            SUBMIT
          </button>
        </div>
      </div> 
      {/* toaster */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default UploadBook
