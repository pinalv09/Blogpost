
import { Navigate } from "react-router-dom";
import RootLayout from "../pages/Rootlayout";


export default function AuthGuard() {
    
    const loginData = JSON.parse(localStorage.getItem("loginData"));
    if(!loginData){
        return <Navigate to="/login" replace/>;
    }
    return <RootLayout/>

}
