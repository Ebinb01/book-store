import apiService from "../api/apiService";

//registerAPI : called by auth component when register button is clicked 

export const registerAPI = async (userData)=>{
   return await apiService("POST",'/register',userData)
}

// loginAPI : called by auth component when login button is clicked 

export const loginAPI = async (userData)=>{
   return await apiService("POST",'/login',userData)
}

// googleLoginAPI : called by auth component when googlw login button is clicked

export const googleLoginAPI = async (userData) => {
   return await apiService("POST",'/google-login',userData)
}

// updateUserAPI : called by edit component when update button is clicked

export const updateUserAPI = async (userId,userData) => {
   return await apiService("PUT",`/edit-user/${userId}`,userData)
}

// addBookAPI = called by uplaodbook component when upload button clicked
 
export const addBookAPI = async(bookDetails)=>{
   return await apiService("POST",'/books',bookDetails)
}

// homeBooksAPI = called by home component when component loads

export const homeBooksAPI = async() => {
   return await apiService("GET",'/home-books',{})
}

// booksPageAPI = called by books component when componenet loaded

export const booksPageAPI = async(searchKey)=>{
   return await apiService("GET",`/all-books?search=${searchKey}`,{})
}

// getUserBooksAPI

export const getUserBooksAPI = async()=>{
   return await apiService("GET",'/user-books',{})
}

//get purchase books api =  called by purchase books when compopnent loaded

export const getUserPurchaseBooksAPI = async() => {
   return await apiService("GET",'/bought-books',{})
}

// remove user books api =  called by book status component when delete button clicked

export const removeBooksAPI = async(bookId) => {
   return await apiService("DELETE",`/books/${bookId}`,{})
}


// view books api = called by view component when page is rendered

export const viewBookAPI = async(bookId) => {
   return await apiService("GET",`/books/${bookId}`,{})
}

// updateAdmin API - called by admin settings component when update button clicked

export const updateAdminAPI = async (adminId,adminData) => {
   return await apiService("PUT",`/profile/${adminId}`,adminData)
}

// get all books api = called by admin resource compnent when component loaded

export const getAllBooksAPI = async()=>{
   return await apiService("GET",'/books-list',{})
} 

// getAllUsersAPI - called by admin resource component when component loaded

export const getAllUsersAPI = async()=>{
   return await apiService("GET",'/users-list',{})
} 

// updateStatusAPI - called by admin resource component when approve button is clicked

export const updateStatusAPI = async(id)=>{
   return await apiService("PUT",`/status/${id}`,{})
}

// buyBookAPI - called by view component when buy button clicked

export const buyBookAPI = async(id)=>{
   return await apiService("PUT",`/books/${id}/buy`,{})
}

// geenrateBookAPI - called by upload book component when title typed

export const generateBookAPI = async(title)=>{
   return await apiService("POST",`/books-ai`,{title})
}