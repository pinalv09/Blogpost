import React, { useState } from "react";
import "./Login.css";
import LoginImage from "../assets/image/phone.jpg"
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

 const Login = () =>{
    const[mobileNumber,setMobileNumber]=useState("")
    const[role,setRole]=useState("")
    const[otp,setOtp]=useState("")
    const[generateOtp,setGenerateOtp]=useState("");
    const navigate = useNavigate();

    const[mobileNumberValidation,setMobileNumberValidation]=useState("")
    const[roleValidation,setRoleValidation]=useState("")
    const[otpValidation,setOtpValidation]=useState("")
    const random=Math.floor(1000 + Math.random() *9000);


    const handleMobileNumberChange=(event)=>{
        const value = event.target.value.replace(/\D/g,"");
        if(value.length <=10){
        console.log(event.target.value);
        setMobileNumber(value)
        setMobileNumberValidation("");
        }
       }

     const handleRoleValueChange=(e)=>{
        console.log(e.target.value);
        setRole(e.target.value)
       // toast.info("OTP sent Successfully");
        setRoleValidation("");
    }
    const handleOtpChange=(e)=>{
        setOtp(e.target.value);
        console.log(e.target.value);
        setOtpValidation("");
        
    }
    const handleGenerateOtp=(e) =>{
        setOtp(random.toString());
        setGenerateOtp(random.toString());
        alert("One Time Password:"+random);
        setOtpValidation("");

    }
    const handleLogin= async (event) =>{
        event.preventDefault();
        
        if(generateOtp != otp){
            toast.error("Invalid OTP");
              return;
            }
        if(!mobileNumber){
            setMobileNumberValidation("Mobile Number Required")
        }
        if(!role){
            setRoleValidation("Choosen Role Must Be Required")
        }
        if(!otp){
            setOtpValidation("OTP Is Required")
        }
        if(!mobileNumber || !role || !otp){
            return;
        }
         toast.success("login successfully");
        const fdata={
            mobileNumber,role,otp
        }
        console.log("Login Data:",fdata);
        setMobileNumber("")
        setRole("")
        setOtp("")
        localStorage.setItem(("loginData"),JSON.stringify(fdata))
        setTimeout(() =>{
            navigate("/");
        },2000);

        try
        {
            const res=await fetch(
                'https://696b4a91624d7ddccaa0b70c.mockapi.io/users'
            );
            const users = await res.json();
            const existingUser = users ?.find((user)=>
                user.mobileNumber == mobileNumber && 
                user.role == role
            );
            if(existingUser){
                const userExistingData = existingUser;
                toast.success("Login Successfully");
                setTimeout ( () =>{
                    localStorage.setItem("loginData",JSON.stringify(userExistingData));
                    navigate("/");
                },2000);
            }else{
                
        
            // setLoading(true);
            const url = 'https://696b4a91624d7ddccaa0b70c.mockapi.io/users';
            const method = "POST";
            const response = await fetch(url,
            {
                method,
                headers: {
                    "Content-Type" : "application/json",
                },
                body : JSON.stringify(fdata),
            });
            if(!response.ok)
            {
                alert("Invalid Request!");
            }
            const data = await response.json();
            console.log("Form Submitted:", data);
           // toast.success("Login Successfully");
            setTimeout(() => {
                localStorage.setItem(("loginData"),JSON.stringify(data));
                navigate("/");
            },6000);
        }
    }
        catch
        {

        } 
    }

   
    return(
        <>
            <div className="login-container">
           <ToastContainer/>
                 <div className="login-left">
                    <img src={LoginImage} alt="Login Illustration"/>
                 </div>

                 <div className="login-right">
                    <h2>Hello, Again</h2>
                    <p className="subtitle">Welcome Back, let's get started</p>
                    
                    <form  onSubmit={handleLogin}>
                        <input
                         type="tel"
                         value={mobileNumber}
                         maxLength={10}
                         onChange={handleMobileNumberChange}
                         placeholder="Enter Mobile Number" 
                         className="input-field"/>
                         {mobileNumberValidation && (<p className="error">{mobileNumberValidation}</p>)}

                        <select className="input-field"
                                value={role}
                                onChange={handleRoleValueChange}>

                            <option value="">Select A Role</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>

                        {roleValidation && (<p className="error">{roleValidation}</p>)}

                        <button className="btn primary"  type="button"onClick={handleGenerateOtp}>Generate OTP</button>

                        <input 
                        type="text" 
                        value={otp}
                        maxLength={4}
                        onChange={handleOtpChange}
                        placeholder="Enter OTP" 
                        className="input-field"/>
                   {otpValidation && (<p className="error">{otpValidation}</p>)}
                       
                        <button className="btn secondary" >Login</button> 
                        
                    
                    </form>
                </div>
            </div>
            </>
    );
}
export default Login;

