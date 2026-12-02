import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { homeBooksAPI } from '../../services/allApi';
import {searchContext} from '../../ContextAPI/ContextShare'
import { toast, ToastContainer } from 'react-toastify';


function Home() {

  const [homeBooks,setHomeBooks] = useState([])
  const {searchKey,setSearchKey} = useContext(searchContext)
  const navigate = useNavigate()

  const getHomeBooks = async()=>{
    const result = await homeBooksAPI()
    // console.log(result);
    if (result.status==200) {
      setHomeBooks(result.data)
    }
  }

  useEffect(()=>{
    getHomeBooks()
  },[])

  // console.log(homeBooks);

  const handleSearch=()=>{
    if (!searchKey) {
      toast.warning("Please enter Book Title..")
    } else if (!sessionStorage.getItem("token")) {
      toast.info("Please Login")
      setTimeout(() => {
        navigate('/login')
      },2000);
    } else if (searchKey && sessionStorage.getItem("token")) {
      navigate("/books")
    } else {
      toast.error("Something went wrong!")
    }
  }
  

  return (
    <>
      <Header/>
      {/* Hero section */}
      <div style={{height:'500px'}} className='flex flex-col justify-center items-center bg-[url(/landing.png)] bg-cover bg-center text-white'>
        <div style={{height:'500px', backgroundColor:'rgba(0,0,0,0.3)'}} className='w-full flex flex-col justify-center items-center' >
          <h1 className='text-6xl font-bold'>Wonderful Gifts</h1>
          <p>Gift your family and friends a book</p>
          <div className='mt-9 flex items-center'>
            <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search a book' className='bg-white p-3 rounded-3xl w-100 text-black' />
            <FaSearch onClick={handleSearch}  className='text-gray-500 cursor-pointer' style={{marginLeft:'-40px'}} />
          </div>
        </div>
      </div>
      {/* New Arrivals */}
      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-3xl font-bold'>New Arrivals</h1>
        <h1 className='text-4xl my-3'>Explore our Latest Collection</h1>
        <div className='md:grid grid-cols-4 w-full my-10'>
          {/* Duplicate according to book */}
            {
              homeBooks.length > 0 ? homeBooks.map(books=>(
                <div className='shadow rounded p-3 m-4 md:my-0'>
                  <img width={'100%'} height={'300px'} src={books.imageURL} alt="book" />
                  <div className='flex flex-col justify-center items-center mt-4'>
                    <h2 className='text-blue-700 font-bold text-xl'>{books.author}</h2>
                    <h3 className='text-lg'>{books.title}</h3>
                    <p className='font-bild text-red-500'>${books.discountPrice}</p>
                  </div>
                </div>
              )) : <p>Loading...</p>
            }
        </div>
        <div className='text-center my-10'>
          <Link to={'/books'} className='bg-black p-3 text-white font-black '>Explore More...</Link>
        </div>
      </section>
      {/* Authors */}
      <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40'>
        <div className='text-center'>
          <h2 className='text-xl font-bold'>Featured Authors</h2>
          <h3 className='text-xl'>Captivates with Each Word</h3>
          <p className='my-5 text-justify'>Welcome to the Author Spotlight section of our bookstore website! This feature is designed to celebrate writers, showcase their creative journeys, and help readers discover the minds behind their favorite books.</p>
          <p className='text-justify'>
            Our Author Features include:
          </p>
          <p className='text-justify my-3'> <span className='font-black'>✨ Author Profiles : </span>
             Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.
          </p>
          <p className='text-justify my-3'> <span className='font-black'>📖 Published Works : </span>
             Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options.
          </p>
          <p className='text-justify my-3'> <span className='font-black'>🎤 Interviews & Insights : </span>
              Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world.
          </p>

        </div>
        <div className='p-5 flex items-center justify-center'>
          <img src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="author" />
        </div>
      </section>
      {/* Testimonials */}
      <section className='md:px-40 my-5 p-5 flex flex-col justify-center items-center ' >
        <h1  className='text-xl font-bold '>TESTIMONIALS</h1>
        <h1 className='text-xl my-2'>See What Others are Saying</h1>
        <div className='my-5 flex flex-col justify-center items-center' >
          <img width={'200px'} height={'200ox'} style={{borderRadius:'50%'}} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" alt="user" />
          <h3 className='my-3'>Luthur King</h3>
          <p className='text-justify'>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
        </div>
      </section>
      
      {/* toast */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default Home
