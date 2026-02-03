import { useContext, useEffect, useState } from 'react';
import './Newpost.css';
import { v4 as uuidv4 } from "uuid";
import { useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import loaderGif from "../assets/Loader.Gif";
import ModeContext from '../Context/ModeContext';
// import Navbar from './Navbar';

export const CreatePostForm = () => {
    const [errors, setErrors] = useState({});
    const navigate = useNavigate(); 
    const location=useLocation();
    console.log(location,"location value");
    const editPostId=location.state?.id || null;
    const [loading,setLoading]=useState(false);
    const ctx =useContext(ModeContext);
    console.log(ctx,"Context value");
    
 
    console.log({editPostId});
    
    const [createPostFormData, setCreatePostFormData] = useState({
        title: "",
        body: "",
        image: "",
    });
    const handleChange = (field, value) => {
        console.log({field,value});
        
        // clear error msg for the field being edited
        setErrors((e) => ({ ...e, [field]: "" }));
        // store form value in state
        setCreatePostFormData({ ...createPostFormData, [field]: value });
    };
     console.log("createPostFormData",createPostFormData);

     console.log("editPostId",editPostId);

     useEffect (() => {
            if(!editPostId) return;
            const posts = JSON.parse(localStorage.getItem("postData")) || [];

            const postToEdit = posts.find((p) => p.id === editPostId);
            console.log(postToEdit,"post Data")
            if(postToEdit){
                setCreatePostFormData({
                    title : postToEdit.title,
                    body : postToEdit.body,
                    image : postToEdit.image,
                });
            }
            
     }, [editPostId] ); 
     

    const handleImageChange = (file) => {
        if (!file) return;
        console.log({file});
        

        // file upload validation
        const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
        if (!allowedTypes.includes(file.type)) {
            setErrors((e) => ({
                ...e,
                image: "Only jpg, jpeg, png files are allowed",
            }));
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setCreatePostFormData({ ...createPostFormData, image: reader.result });
            setErrors((e) => ({ ...e, image: "" }));
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault(); 
        const newErrors = {};
        if (!createPostFormData.title.trim()) newErrors.title = "Title is required";
        if (!createPostFormData.body.trim()) newErrors.body = "Body is required";
        if (!createPostFormData.image) newErrors.image = "Image is required";

        setErrors(newErrors);
        console.log("Object Keys ", Object.keys(newErrors));
        

        if (Object.keys(newErrors).length > 0) 
            return;

         // Show loader overlay
    setLoading(true);

    setTimeout(() => {
      const existingPosts = JSON.parse(localStorage.getItem("postData")) || [];

      if (editPostId) {
        const updatedPosts = existingPosts.map((p) =>
          p.id === editPostId ? { ...p, ...createPostFormData } : p
        );
        localStorage.setItem("postData", JSON.stringify(updatedPosts));
        toast.success("Post Updated Successfully.🤗");
      } else {
        const updatePosts = [...existingPosts, { id: uuidv4(), ...createPostFormData }];
        localStorage.setItem("postData", JSON.stringify(updatePosts));
        toast.success("Post Added Successfully.🤗");
      }

      // navigate home
      navigate("/");
    }, 2000); // loader show for 2 seconds
  };
    //     // Get existing posts from local storage
    //     const existingPosts = JSON.parse(localStorage.getItem("postData")) || [];

    //     if(editPostId){
    //         console.log("createpostFormDarta",createPostFormData);

    //         const updatedPosts = existingPosts.map((p) =>
    //         p.id === editPostId ?{...p, ...createPostFormData}:p);

    //         localStorage.setItem("postData",JSON.stringify(updatedPosts));
    //         navigate("/");
    //         return;
    //     }

    //     // Add new post to the array
    //     const updatedPosts = [...existingPosts,
    //         { id : uuidv4(), ...createPostFormData},
    //     ];

    //     localStorage.setItem("postData", JSON.stringify(updatedPosts));
    //     console.log("Post Submitted :",createPostFormData);
        
        
    //     // Reset form
    //     setCreatePostFormData({
    //         title: "",
    //         body: "",
    //         image: "",
    //     });

    //     // Navigate after 3 seconds
    //     toast.success("post Add Successfully!");
    //     setTimeout(() => {
    //         navigate("/");
    //     }, 6000);
    // };

    return (
        <>
       {/* <Navbar/> */}
        <ToastContainer/>
        <div className={`main ${ctx.mode}`}>
            <br /> <h1 className='create'>{editPostId ? "Updated Post":"Let's Create New Post" }</h1>
            <form className="sub" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={createPostFormData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    placeholder="Enter Title"
                />
                {errors.title && <span className='error'>{errors.title}</span>}

                <textarea
                    value={createPostFormData.body}
                    onChange={(e) => handleChange("body", e.target.value)}
                    placeholder="Enter Description"
                />
                {errors.body && <span className='error'>{errors.body}</span>}

                <input
                    type="file"
                    onChange={(e) => handleImageChange(e.target.files[0])}
                    accept="image/jpeg, image/png, image/jpg"
                />
                {errors.image && <span className='error'>{errors.image}</span>}
                
                {createPostFormData.image && (
                    <img
                        src={createPostFormData.image}
                        alt="preview"
                        style={{ width: 200, borderRadius: 10, marginTop: 10 }}
                    />
                )}
                <div className="btn-group">
                <button type='submit' className='addBtn'>{editPostId ? "Edit Post" : "Add Post"}</button>

                <button className='cancelBtn'>
                    Cancel
                </button>
                </div>
            </form> 
            {/* ✅ Loader overlay */}
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <img src={loaderGif} alt="loading" style={{ width: 150 }} />
        </div>
      )}
        </div>
        </>
    );
};

export default CreatePostForm;
