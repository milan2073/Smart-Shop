// import React from 'react'
// import "./Navbar.css"
// import navlogo from "../../assets/nav-logo.svg"
// import navProfile from "../../assets/nav-profile.svg"

// const Navbar = () => {
//   const logout = () => {
//   localStorage.removeItem("token");
//   window.location.href = "/login";
// }
//   return (
//     <div className='navbar'>
//     <img src={navlogo} alt="" className="nav-logo" /> 
//     <img src={navProfile} className='nav-profile' alt="" />
//     <button onClick={logout}>Logout</button>
//     </div>
//   )
// }

// export default Navbar
// import React from 'react'
// import "./Navbar.css"
// import navlogo from "../../assets/nav-logo.svg"
// import navProfile from "../../assets/nav-profile.svg"
// import { useNavigate } from "react-router-dom"

// const Navbar = () => {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token"); // remove login data
//     navigate("/login");               // redirect instantly
//   }

//   return (
//     <div className='navbar'>
//       <img src={navlogo} alt="" className="nav-logo" /> 
//       <img src={navProfile} className='nav-profile' alt="" />
//       <button onClick={logout}>Logout</button>
//     </div>
//   )
// }

// export default Navbar
import React from 'react'
import "./Navbar.css"
import navlogo from "../../assets/nav-logo.svg"
import navProfile from "../../assets/nav-profile.svg"
import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token"); // remove login data
    navigate("/login");               // redirect instantly
  }

  return (
    <div className='navbar'>
      <img src={navlogo} alt="" className="nav-logo" /> 
      <img src={navProfile} className='nav-profile' alt="" />
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Navbar