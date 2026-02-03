import "../components/PostDetail.css";
import React ,{useEffect, useState} from "react";
import ConfirmationModal from "./Conformationmodel";
import { useParams,useNavigate } from "react-router-dom";

export function PostDetail() {
 
  
  const loggedInUserData=JSON.parse(localStorage.getItem("loginData")) || {}
  console.log(loggedInUserData);

  const[ showModel, setShowModel] = useState(false);
   const [selectedIndex, setSelectedIndex] = useState(null);
  const {postId} = useParams();//used to get dynamic vlaue from url
  const navigate = useNavigate();
  const [currentpost ,setCurrentPost] = useState(null);  //used to store single post data

  const postData=
    JSON.parse(localStorage.getItem("postData")) || [];    
   
    const handleEdit = (id) =>{
      console.log({id});
      navigate("/new-post",{state: {id} });
      
    }
  useEffect( () => {
    // find () method =apply only on array ,return single object
    const filtered =postData.find(item =>String(item.id)=== String(postId));
    if (filtered) {
      setCurrentPost(filtered);
    }
    if(filtered) {
      setCurrentPost(filtered);
    }
  },[postId]);

  const openDeleteModel = (index) => {
    setSelectedIndex(index);
    setShowModel(true);
  };

 const confirmDelete = () => {
    const updatedPostData = postData.filter( (_, i) => i !== selectedIndex  );
    localStorage.setItem("postData", JSON.stringify(updatedPostData));
    setShowModel(false);
    navigate("/");
  };
  if (!currentpost) {
    return <p className="no">No Data Found</p>;
  }
    
      // const showModelHandler = () => {
      //   setShowModel(true);
      // };
      // const hideModelHandler = () => {
      //   console.log("Model Close");
      //   setShowModel(false);
      // };
      
  return (
    <>
    <div className="postdetail-page">
      <div className="container">
        <div className="image-section">
          <img
            src={currentpost.image}
            alt="Description"
            className="page-image"
          />
        </div>

        <div className="description-section">
          <h1>{currentpost.title}</h1>
          <p>{currentpost.body}</p>
          {loggedInUserData?.role === "admin" ?  

          <div className="action-buttons">
            <button className="dlt-btn"  onClick={() =>
             openDeleteModel(
                postData.findIndex(
                  (item) => String(item.id) === String(postId)
                )
              )
            }>Delete</button>
            <button className="edt-btn" onClick={() => handleEdit(currentpost.id)}>Edit</button>
          </div>
            :<></>}
        </div>
      </div>
    </div>
    {showModel && (
          <ConfirmationModal 
            title="Delete"
            desc = "You are about to  Delete are you sure ?"
            onClose={() => setShowModel(false)}
           onConfirm={confirmDelete}
            confirmBtnText="Delete"

          />
        )}

    </>
  );
}

export default PostDetail;  