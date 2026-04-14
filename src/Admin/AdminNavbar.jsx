import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Logo from '../components/logo.png'
import './admin.css';

import AdminHome from './AdminHome'
import AddAgent from './AddAgent'
import ViewAgents from './ViewAgents'
import { useAuth } from '../contextapi/AuthContext';
import AdminLogin from './AdminLogin';
export default function AdminNavbar() {

   const { setIsAdminLoggedIn } = useAuth(); 

  const handleLogout = () => 
  {
    setIsAdminLoggedIn(false); 
  };

  return (
    <div>
      <nav className="navbar">
      <div className="logo-section">
        <img src={Logo} alt="Logo" className="logo-img" />
        <i>tripSy</i>
      </div>
      <div className="title">TRAVEL BOOKING SYSTEM</div>
      <ul className="nav-links">
        <li><Link to="/admin/home">Home</Link></li>
        <li><Link to="/admin/add/agent">Add Agent</Link></li>
        <li><Link to="/admin/view/agents">View Agents</Link></li>
        {/* <li><Link to="/admin/view/customers">View Customers</Link></li> */}

        <li><Link to="/adminlogin" onClick={handleLogout}>Logout</Link></li>
      </ul>
    </nav>

        <Routes>
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/admin/home" element={<AdminHome />} />
          <Route path="/admin/add/agent" element={<AddAgent />} />
          <Route path="/admin/view/agents" element={<ViewAgents />} />


        </Routes>
    </div>
  )
}
