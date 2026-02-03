import "./EditProfileModel.css";
import { useEffect, useState } from "react";

const EditProfileModal = ({  onClose, userId}) => {
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    role: "",
    otp: "",
  });
const [loading,setLoading] =useState(true);
  useEffect(()=>
  {
    console.log("userId in modal =", userId);
    if(userId){
      fetchUsersById();
    }
  },[userId]);

  const fetchUsersById = async () => {
    try {
      setLoading(true);
  
      const response = await fetch(
        `https://696b4a91624d7ddccaa0b70c.mockapi.io/users/${userId}`
      );
  
      const data = await response.json();
      console.log("API DATA =", data);
      setFormData({
        name: data?.name || "",
        mobileNumber: data?.mobileNumber || "",
        role: data?.role|| "",
        otp: data?.otp || "",
      });
      
    } catch (error) {
      console.error("Fetch User Error: ", error);
    } finally {
      setLoading(false);
    }

  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev)=>({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    try {
      setLoading(true); 
      const response = await fetch(
        `https://696b4a91624d7ddccaa0b70c.mockapi.io/users/${userId}`,
        {
          method: "PUT", 
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData), 
        }
      );
  
      if (response.ok) {
        const updatedUser ={ 
          id:userId,
          ...formData
        };
        localStorage.setItem("loginData",JSON.stringify(updatedUser));
        alert("Information Saved Successfully");
        onClose();
      } else {
        alert("Not Saved data");
      }
    } catch (error) {
      console.error("Update Error:", error);
      alert("server Connection Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
      <form onSubmit={handleSubmit}>
        <h2>Edit Profile</h2>
         
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobileNumber"
          placeholder="Mobile Number"
          maxLength={10}
          value={formData.mobileNumber}
          onChange={handleChange}
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          disabled={true}
        >
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="text"
          name="otp"
          placeholder="Enter OTP"
          maxLength={4}
          value={formData.otp}
          onChange={handleChange}
          disabled={true}
        />
        
        <div className="modal-actions">
          <button className="cancel-btn" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="save-btn"  >
            Save
          </button>
        </div>
        </form>
      </div>
    </div>
  );
};


export default EditProfileModal;