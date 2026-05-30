// import React, { useState } from "react";
// import "../styles/ProfileDropdown.css"

// function ProfileDropdown({ username }) {
//   const [isOpen, SetIsOpen] = useState(false);

//   const toggleDropdown = () => SetIsOpen(!isOpen);

//   const handleLogout = () => {
//     console.log("User logged out");
//   };
//   return (
//     <div className="profile-dropdown">
//       <button onClick={toggleDropdown}>
//         <img src="useravatar.png" alt="User Avatar" />
//         {username || "Guest"}
//       </button>
//       {isOpen && (
//         <div className="dropdown-menu">
//           <a href="#">Profile</a>
//           <a href="#">Order</a>
//           <button onClick={handleLogout}>Logout</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ProfileDropdown;

import React, { useState } from "react";
import "../styles/ProfileDropdown.css";
import { useNavigate } from "react-router-dom";

function ProfileDropdown({ username }) {

  const [isOpen, setIsOpen] = useState(false);
   const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:9090/api/auth/logout', {
        method:'POST',
        credentials:'include',
      });
      if(response.ok) {
        console.log("User successfully logged out");
        navigate("/");
      }else{
        console.log("Failed to log out");
        
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };
  const handleOderClick = () => {
    navigate('/orders');
  }

  return (
    <div className="profile-dropdown">

      {/* Profile Button */}
      <button
        className="profile-btn"
        onClick={toggleDropdown}
      >

        <div className="profile-icon">
          👤
        </div>

        <span className="profile-username">
          {username || "Guest"}
        </span>

      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="dropdown-menu">

          <a href="#">Profile</a>

          <a onClick={handleOderClick}>Orders</a>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>
      )}

    </div>
  );
}

export default ProfileDropdown;