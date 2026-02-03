import React, { useContext, useState } from "react";
import "./Navbar.css";
import { MdDarkMode } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import ConfirmationModal from "./Conformationmodel";
import EditProfileModal from "./EditProfileModel";
import ModeContext from "../Context/ModeContext";

function Navbar() {
  const navigate = useNavigate();
  const ctx = useContext(ModeContext);//light-dark mode change use


  
  const loggedInUserData =
    JSON.parse(localStorage.getItem("loginData")) || {};

  const useInitial = loggedInUserData?.role
    ? loggedInUserData.role.charAt(0).toUpperCase()
    : "";

  const [showModel, setShowModel] = useState(false);
  const [openModel, setOpenModel] = useState(false);
  
  const logoutHandler = () => {
    localStorage.removeItem("loginData");
    setShowModel(false);
    toast.success("Logout !");
    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <>
      
      <div className={`container ${ctx.mode === "dark" ? "container-dark" : "container-light"}`}>

        {/* LEFT */}
        <h1 className="logo">BlogPost</h1>

        {/* CENTER */}
        <div className="menubar">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "menu active-link" : "menu"
                }
              >
                Home
              </NavLink>
            </li>

            {loggedInUserData?.role === "admin" && (
              <li>
                <NavLink
                  to="/new-post"
                  className={({ isActive }) =>
                    isActive ? "menu active-link" : "menu"
                  }
                >
                  New Post
                </NavLink>
              </li>
            )}

            <li>
              <NavLink
                to="/explorepost"
                className={({ isActive }) =>
                  isActive ? "menu active-link" : "menu"
                }
              >
                Explore Post
              </NavLink>
            </li>

            <li>
              <p className="menu" onClick={() => setShowModel(true)}>
                Logout
              </p>
            </li>

            <li>
              <p className="menu"></p>
            </li>
          </ul>
        </div>

        <div className="right-section">
          <div className="dark-mode">
            <MdDarkMode />
            <span onClick={ctx.toggleMode}> {ctx.mode === "dark" ? "Light" : "Dark"}</span>

          </div>
          <button className="profile-btn" onClick={ () => setOpenModel(true)}>{useInitial}</button>
        </div>
      </div>

      <ToastContainer />

      {showModel && (
        <ConfirmationModal
          title="Logout"
          desc="You are about to logout. Are you sure?"
          onClose={() => setShowModel(false)}
          onConfirm={logoutHandler}
          confirmBtnText="Logout"
        />
      )}
      {openModel &&
      <EditProfileModal
       isOpen={openModel}
       onClose={ () => setOpenModel(false)}
       userId={loggedInUserData?.id}/>
      }
    </>
  );
}

export default Navbar;
