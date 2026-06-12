import { createContext, useState } from "react";

 

  export let UserContext=createContext();
 export function UserContextProvider({children}){
    let[Userlogin,Setuserlogin] = useState(localStorage.getItem("token"));
     return (
         <UserContext.Provider value={{ Userlogin, Setuserlogin }}>
             {children}
         </UserContext.Provider>
     );
 }
