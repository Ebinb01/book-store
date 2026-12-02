import axios from "axios"

const axiosInstance = axios.create({
    // baseURL:'http://localhost:3000',
    baseURL:'https://book-server-aoig.onrender.com',
    timeout:3000
})

// response interceptors : Handling token by append header
axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error);
    }
)


// response interceptors : Handling common / Global Errors

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("response received!");
        return response
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if (status == 401) {
                console.log("UnAuthorized Access - Invalid Token");
            }else if (status == 404) {
                console.log("api not found");
            } else if (status == 500) {
                console.log("server Error");
            } else if (error.request) {
                console.log("Client Error");
                return error.request
            } else {
                console.log("Error : "+error.message);
            }
            return Promise.reject(error);
        }
    }
)

export default axiosInstance