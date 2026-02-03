import { useContext, useState } from "react";
import Card from "../components/Card";
import ConfirmationModal from "../components/Conformationmodel";
import { useNavigate } from "react-router-dom";
import Snowfall from 'react-snowfall';
import { FaArrowUp } from "react-icons/fa";
import ModeContext from "../Context/ModeContext";

export function Homepage() {


   const ctx =useContext(ModeContext);
   console.log(ctx,"Context value");
   
  const [showModel, setShowModel] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const navigate = useNavigate(); 

  const [allpostData, setAllPostData] = useState(
  JSON.parse(localStorage.getItem("postData")) || []
);
const scrollToSelecttion = (id) =>{
 const element = document.getElementById(id);
 if(element){
  element.scrollIntoView({behavior : 'smooth'})
 } 
} 

  const openDeleteModel = (index) => {
    console.log(index,"Index");    
    setSelectedIndex(index);
    setShowModel(true);
  };

  const confirmDelete = () => {
    const updatedPostData = allpostData.filter( (_, i) => i !== selectedIndex  );
    setAllPostData(updatedPostData);
    localStorage.setItem("postData", JSON.stringify(updatedPostData));
    setShowModel(false);
  };
  const clickHandler = (id) => {
    navigate(`/posts/${id}`);
  };

  const handleEdit = (id) =>{
    console.log({id});
    navigate("/new-post",{state: {id} });
    
  }

  return (
    <>
    <div className={`posts-section ${ctx.mode}`}>
      <span id='top'></span>
      <h1 className="home-title">Created Posts</h1>
      <div className={`card-container ${ctx.mode}`}>
      
          <Snowfall />
    
        {allpostData.length === 0 ? (
          <p>No data found</p>
        ) : (
            allpostData.map((item, index) => {
              return(
              <Card
                key={item.id}
                title={item.title}
                desc={item.body}
                image={item.image}
                onDelete={() => openDeleteModel(index)}
                onRedirect={()=>clickHandler(item.id)}
                onEdit={()=>handleEdit(item.id)}
              />
              );
          })
          )}
        <button onClick={ () =>{scrollToSelecttion('top') }} className="scroll-top-btn"><FaArrowUp className="scroll-top-btn"/></button>
        </div>
        </div>

        {showModel && (
          <ConfirmationModal
            title="Delete Post"
            desc="Are you sure you want to delete this post?"
            onClose={() => setShowModel(false)}
            onConfirm={confirmDelete}
            confirmBtnText="Delete"
            
          />
        )}
    </>
  );
}
