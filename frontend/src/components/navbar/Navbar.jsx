import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
  const navigate = useNavigate();
  const location = useLocation();

  // Function to handle navigation
  const handleNavigation = (path, menuItem) => {
    setMenu(menuItem);
    navigate(path);
  }

  // Function to handle scroll navigation (for anchor links)
  const handleScrollNavigation = (sectionId, menuItem) => {
    setMenu(menuItem);
    
    // If we're not on home page, navigate to home first then scroll
    if (location.pathname !== '/') {
      navigate('/');
      // Use setTimeout to ensure navigation completes before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <div className='navbar'>
       <div onClick={() => handleNavigation('/', menu)}>
      <img src={assets.logo} alt="logo" className='logo' /></div>
      <ul className="navbar-menu">
        <li onClick={() => handleNavigation('/', "home")} className={menu === "home" ? "active" : ""}>
          Home
        </li>
        <li onClick={() => handleScrollNavigation('explore-menu', "menu")} className={menu === "menu" ? "active" : ""}>
          Menu
        </li>
        <li onClick={() => handleScrollNavigation('app-download', "mobile-app")} className={menu === "mobile-app" ? "active" : ""}>
          Mobile-App
        </li>
        <li onClick={() => handleScrollNavigation('footer', "contact us")} className={menu === "contact us" ? "active" : ""}>
          Contact Us
        </li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="search" />
        <div className="navbar-search-icon">
          <div onClick={() => handleNavigation('/cart', menu)}>
            <img src={assets.basket_icon} alt="cart" />
          </div>
          <div className="dot"></div>
        </div>
        <button onClick={() => setShowLogin(true)}>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar