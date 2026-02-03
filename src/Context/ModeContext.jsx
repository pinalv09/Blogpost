import React, { useState } from "react";

const ModeContext =  React.createContext({
    mode:"light",
    toggleMode:() =>{},
});
export const ModeContextProvider =(Props ) =>{
    const [mode,setMode]=useState("light");
    const toggleMode = () =>{
        if(mode === "light"){
            setMode("dark");
        }
        else{
            setMode("light");
        }

    };
    return(
        <ModeContext.Provider value={{mode:mode,toggleMode}}>
            {Props.children}
        </ModeContext.Provider>
    );
}
export default ModeContext;