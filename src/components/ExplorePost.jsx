import { useContext, useEffect, useState } from "react";
import "./ExplorePost.css";
import { FaSearch } from "react-icons/fa";
import Card from "./Card";
import Pagination from "./Pagination";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ConfirmationModal from "./Conformationmodel";
import ModeContext from "../Context/ModeContext";

export default function ExplorePost() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const ctx = useContext(ModeContext);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [postId, setPostId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    body: "",
    image: ""
  });

  const [errors, setErrors] = useState({});

  const [currentPage, setCurrentPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(10);
 const [showDeleteModel,setShowDeleteModel]=useState(false);
 const [deleteId,setDeleteId] = useState(false);
  
    const openDeleteModel =(id)=>{
      setDeleteId(id);
      setShowDeleteModel(true);
    }
    const closeDeleteModel=()=>{
      setShowDeleteModel(false);
      setDeleteId(null);
    }

  /* ================= FETCH DATA ================= */
  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://696b4a91624d7ddccaa0b70c.mockapi.io/Postdata"
      );
      const data = await res.json();
      const reverseData = [...data].reverse();
      setPosts(reverseData);
      setFilteredPosts(reverseData);
    } catch (err) {
      toast.error("API Error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete =async() => {
    try{
      setLoading(true);
      const res =await fetch(
          `https://696b4a91624d7ddccaa0b70c.mockapi.io/Postdata/${deleteId}`,
          {method:"DELETE"}
      );
      if(!res.ok) throw new Error ("Delete Failed");

      toast.success("post Deleted SUccessfully");
      fetchData();
      closeDeleteModel();
           
    }
    catch(error){
      toast.error("delete Failed");
    }
    finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= SEARCH ================= */
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setCurrentPage(1);

    const result = posts.filter(
      (item) =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.body.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredPosts(result);
  };

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    let err = {};
    if (!formData.title.trim()) err.title = "Title required";
    if (!formData.body.trim()) err.body = "Body required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ================= GET POST BY ID ================= */
  const postDataGetById = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://696b4a91624d7ddccaa0b70c.mockapi.io/Postdata/${id}`
      );
      const data = await res.json();

      setFormData({
        title: data.title,
        body: data.body,
        image: data.image
      });

      setPostId(id);
      setShowForm(true);
    } catch (err) {
      toast.error("Failed to fetch post ❌");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const url = postId
        ? `https://696b4a91624d7ddccaa0b70c.mockapi.io/Postdata/${postId}`
        : `https://696b4a91624d7ddccaa0b70c.mockapi.io/Postdata`;

      const method = postId ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          body: formData.body,
          image:
            formData.image ||
            `https://picsum.photos/seed/${Date.now()}/300/200`
        })
      });

      toast.success(postId ? "Post Updated ✅" : "Post Added ✅");

      setFormData({ title: "", body: "", image: "" });
      setPostId(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      toast.error("Submit failed ❌");
    } finally {
      setLoading(false);
    }
  };

  /* ================= PAGINATION ================= */
  const startIndex = (currentPage - 1) * postPerPage;
  const totalPages = Math.ceil(filteredPosts.length / postPerPage);

  return (
    <>
      <ToastContainer position="top-right" />

      <div className={`explore-container ${ctx.mode}`}>
        <h2>Explore Posts</h2>
             
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input type="text" value={search} onChange={handleSearch} placeholder="Search..." />
      </div>

      </div>
       <div className={`homescreen ${ctx.mode}`}>
      <button onClick={() => setShowForm(true)}>Create Post</button>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
          />
          {errors.title && <p>{errors.title}</p>}

          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            placeholder="Body"
          />
          {errors.body && <p>{errors.body}</p>}

          <button type="submit">Submit</button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </form>
      )}

      <div className="explore-grid">
        {loading ? (
          <h2>Loading...</h2>
        ) : filteredPosts.length === 0 ? (
          <h2 style={{textAlign:"center", color: "purple"}}>No Data Found</h2>
        ) : (
          filteredPosts
            .slice(startIndex, startIndex + postPerPage)
            .map((item) => (
              <Card
                key={item.id}
                title={item.title}
                desc={item.body}
                image={item.image}
                id={item.id}
                from="explore"
                onEdit={() => postDataGetById(item.id)}
                onDelete={()=> { setDeleteId(item.id); setShowDeleteModel(true);}}
              />
            ))
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={() => setCurrentPage((p) => p - 1)}
        onNext={() => setCurrentPage((p) => p + 1)}
        postPerPage={postPerPage}
        onPageSizeChange={(size) => {
          setPostPerPage(size);
          setCurrentPage(1);
        }}
      />
      </div>

      {showDeleteModel && (<ConfirmationModal
      title="Delete Post"
      desc="Are You Sure Want To Delete This Post ?"
      onClose={()=>{ setShowDeleteModel(false); setPosts(null)}}
      onConfirm={handleDelete}
      confirmBtnText="Delete"      
      />
    )}
    </>
  );
}
