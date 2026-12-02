import React, { useEffect, useState } from 'react'
import { getUserBooksAPI, removeBooksAPI } from '../../services/allApi'

function SellBookStatus() {
  const [uploadBooks,setUploadBooks] = useState([])

  const getUserUploadBooks = async()=>{
    const result = await getUserBooksAPI()
    if (result.status==200) {
      setUploadBooks(result.data)
    }
  }

  const removeBooks = async(id)=>{
    const result = await removeBooksAPI(id)
    if (result.status==200) {
      getUserUploadBooks()
    }
  }

  useEffect(()=>{
    getUserUploadBooks()
  },[])


  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded books */}
        {
          uploadBooks.length>0 ? uploadBooks.map(book=>(
              <div className='p-5 rounded mt-4 bg-gray-100'>
                <div className='md:grid items-center grid-cols-[3fr_1fr]'>
                  <div className='px-4'>
                    <h1 className='text-2xl'>{book.title}</h1>
                    <h2 className='text-xl'>{book.author}</h2>
                    <h3 className='text-lg text-blue-500'>${book.discountPrice}</h3>
                    <p className='text-justify mt-5'><span className='font-semibold'>Abstract</span>: {book.abstract} </p>
                    {/* status Images */}
                    <div className='flex mt-3'>
                      {
                        book.status=='pending' ?
                          <img width={'120px'} height={'120px'} src="https://static.thenounproject.com/png/3044640-200.png" alt="Pending" />
                        : book.status=='approved' ?
                          <img width={'120px'} height={'120px'} src="https://static.thenounproject.com/png/1872977-200.png" alt="Approved" />
                        :
                        <img width={'120px'} height={'120px'} src="https://cdn-icons-png.flaticon.com/512/6464/6464437.png" alt="Sold" />}
                    </div>
                  </div>
                  <div className='px-4 mt-4 md:mt-0'>
                    <img className='w-full' src={book.imageURL} alt="No image" />
                    <div className='mt-4 flex justify-end'>
                      <button onClick={()=>removeBooks(book._id)} className='cursor-pointer bg-red-600 text-white p-2 rounded' >Delete</button>
                    </div>
                  </div>
                </div>
              </div>
          )) :
          <p>Nothing to Display...You haven't added any books yet!!</p>
        }
      </div>
    </>
  )
}

export default SellBookStatus
