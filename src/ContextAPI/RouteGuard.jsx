import React, { createContext, useEffect, useState } from 'react'

export const routeGuardContext = createContext()

function RouteGuard({children}) {

    const [role,setRole] = useState("")
    const [authorizedUser,setAuthorizedUser] = useState(false)

    useEffect(()=>{
        if (sessionStorage.getItem("user") && sessionStorage.getItem("token")) {
            const user = JSON.parse(sessionStorage.getItem("user"))
            setRole(user.role)
            setAuthorizedUser(true)
        }
    },[role,authorizedUser])

  return (
    <>
        <routeGuardContext.Provider value={{role,setRole,authorizedUser,setAuthorizedUser}}>
            {children}
        </routeGuardContext.Provider>
    </>
  )
}

export default RouteGuard
