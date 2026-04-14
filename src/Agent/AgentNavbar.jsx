import React from 'react'
import {Link, Routes, Route } from 'react-router-dom'
import Logo from '../components/logo.png'
import './agent.css'

import { useAuth } from '../contextapi/AuthContext';
import AgentHome from './AgentHome'
import AgentProfile from './AgentProfile'
import AgentLogin from './AgentLogin';
import ViewFlightBookings from './ViewFlightBookings'
import ViewFlightsByAgent from './ViewFlightsByAgent'
import AddFlight from './AddFlight'
import AddHotel from './AddHotel'
import ViewHotelsByAgent from './ViewHotelsByAgent'
import ViewHotelBookings from './ViewHotelBookings'
export default function AgentNavbar() {

  const { setIsAgentLoggedIn } = useAuth(); 

  const handleLogout = () => 
 {
  setIsAgentLoggedIn(false);
  sessionStorage.clear()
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
        <li><Link to="/agent/home">Home</Link></li>
          <li className="dropdown">
            <span>View ▾</span>
            <ul className="dropdown-menu">
              <li className="dropdown-item"><Link to="/agent/view/hotels">Hotels</Link></li>
              {/* <li className="dropdown-item"><Link to="/agent/view/trains">Trains</Link></li> */}
              <li className="dropdown-item"><Link to="/agent/view/flights">Flights</Link></li>
            </ul>
          </li>
          <li className="dropdown">
            <span>View Booking ▾</span>
            <ul className="dropdown-menu">
              <li className="dropdown-item"><Link to="/agent/view/hotelbookings">Hotels</Link></li>
              {/* <li className="dropdown-item"><Link to="/agent/view/trainsbooking">Trains</Link></li> */}
              <li className="dropdown-item"><Link to="/agent/view/flightbookings">Flights</Link></li>
            </ul>
          </li>
          <li className="dropdown">
            <span>Add▾</span>
            <ul className="dropdown-menu">
              <li className="dropdown-item"><Link to="/agent/add/hotels">Hotels</Link></li>
              {/* <li className="dropdown-item"><Link to="/agent/add/trains">Trains</Link></li> */}
              <li className="dropdown-item"><Link to="/agent/add/flights">Flights</Link></li>
            </ul>
          </li>
        <li><Link to="/agent/profile">Profile</Link></li>
        <li><Link to="/agentlogin" onClick={handleLogout}>Logout</Link></li>
      </ul>
    </nav>

      
<Routes>
        <Route path="/agentlogin" element={<AgentLogin />} />
        <Route path="/agent/home" element={<AgentHome />} />
        <Route path="/agent/profile" element={<AgentProfile />} />
        <Route path="/agent/view/flightbookings" element={<ViewFlightBookings />} />
        <Route path="/agent/view/hotelbookings" element={<ViewHotelBookings />} />


        <Route path="/agent/view/flights" element={<ViewFlightsByAgent/>} />
        <Route path="/agent/view/hotels" element={<ViewHotelsByAgent/>} />

        <Route path="/agent/add/flights" element={<AddFlight/>} />
        <Route path="/agent/add/hotels" element={<AddHotel/>} />



      </Routes>
        
    </div>
  )
}
