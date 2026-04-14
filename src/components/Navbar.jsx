import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Logo from './logo.png'
// import '../style/navbar.css'
// import '../style/app.css'
// import '../style/home.css'
import Register from '../Customer/Register'
import Home from './Home'
import AgentLogin from '../Agent/AgentLogin'
import AdminLogin from '../Admin/AdminLogin'
import CustomerLogin from '../Customer/CustomerLogin'
import ContactUs from './ContactUs'
export default function Navbar() {
  return (
    <div>
      <nav className="navbar">
      <div className="logo-section">
        <img src={Logo} alt="Logo" className="logo-img" />
        <i>tripSy</i>
      </div>
      <div className="title">TRAVEL BOOKING SYSTEM</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li className="dropdown">
            <span>Login ▾</span>
            <ul className="dropdown-menu">
              <li><Link to="/customerlogin">Customer</Link></li>
              <li><Link to="/agentlogin">Agent</Link></li>
              <li><Link to="/adminlogin">Admin</Link></li>
            </ul>
        </li>
        <li><Link to="/customer/registration">Register</Link></li>

      </ul>
    </nav>

      <div className="body-container">
        <div className="sidebar">
          <ul  className="nav-links-menu">
          <li><Link to="/agent/view/hotels">View Hotels</Link></li>
          <li><Link to="/agent/view/flights">View Flights</Link></li>
          {/* <li><Link to="/agent/view/trains">View Trains</Link></li>
          <li><Link to="/agent/view/buses">View Buses</Link></li> */}
          </ul>
        </div>

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<ContactUs />} />

            <Route path="/customer/registration" element={<Register />} />
            <Route path="/customerlogin" element={<CustomerLogin />} exact />
        <Route path="/adminlogin" element={<AdminLogin />} exact />
        <Route path="/agentlogin" element={<AgentLogin />} exact />
            <Route path="*" element={<div>Page Not Found</div>} />
          </Routes>
        </div>
      </div>
    </div>
  )
}