import { createContext, useState } from "react";




 export let CounterContext = createContext();


 export function CounterContextProvider({ children }) {
     let[Count,SetCount] = useState(0);

    return (
        <CounterContext.Provider value={{ Count, SetCount }}>
            {children}
        </CounterContext.Provider>
    )
 

  
  
}