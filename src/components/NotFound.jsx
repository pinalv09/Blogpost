import Error from "../assets/Error.json";
import Navbar from "./Navbar";
import "@lottiefiles/lottie-player"; 

export default function NotFound() {
    return (

        <div style={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%",
            height: "100%",        
        
            flexDirection: "column", 
            justifyContent: "center", 
            alignItems: "center",
            zIndex: 1000,
         }}>

          <Navbar />
         
        
          <lottie-player
            src={JSON.stringify(Error)} 
            loop
            autoplay
            style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain' 
            }}>
          </lottie-player>
          </div>
        
    );
}

