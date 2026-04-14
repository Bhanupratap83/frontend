import React from 'react'
import {Link, Routes , Route} from 'react-router-dom'
import Logo from '../components/logo.png'
import './customer.css'

import { useAuth } from '../contextapi/AuthContext';
import CustomerHome from './CustomerHome'
import CustomerLogin from './CustomerLogin'
import CustomerProfile from './CustomerProfile'
import ViewAllFlights from './ViewAllFlights'
import BookFlight from './BookFlight'
import BookedFlights from './BookedFlights'
import ViewAllHotels from './ViewAllHotels'
import BookedHotels from './BookedHotels'
import BookHotel from './BookHotel'
import CustomerUpdateProfile from './CustomerUpdateProfile'
import ContactUs from '../components/ContactUs'
export default function CustomerNavbar() {

  const { setIsCustomerLoggedIn } = useAuth(); 

  const handleLogout = () => 
 {
    setIsCustomerLoggedIn(false);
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
        <li><Link to="/customer/home">Home</Link></li>
        <li className="dropdown">
                    <span>View Bookings▾</span>
                    <ul className="dropdown-menu">
                      <li className="dropdown-item"><Link to="agent/view/bookedhotels">Hotels</Link></li>
                      {/* <li className="dropdown-item"><Link to="agent/view/bookedtrains">Trains</Link></li> */}
                      <li className="dropdown-item"><Link to="agent/view/bookedflights">Flights</Link></li>
                    </ul>
                  </li>
        <li><Link to="/customer/profile">Profile</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li><Link to="/customerlogin" onClick={handleLogout}>Logout</Link></li>

      </ul>
    </nav>

      <div className="body-container">
        <div className="sidebar">
          <ul  className="nav-links-menu">
          <li><Link to="/view/hotels">View Hotels</Link></li>
          <li><Link to="/view/flights">View Flights</Link></li>
          {/* <li><Link to="/view/trains">View Trains</Link></li>
          <li><Link to="/view/buses">View Buses</Link></li> */}
          </ul>
        </div>

        <Routes>
          <Route path="/customerlogin" element={<CustomerLogin />} />
        <Route path="/customer/home" element={<CustomerHome />} />
        <Route path="/view/flights" element={<ViewAllFlights />} />
        <Route path="/view/hotels" element={<ViewAllHotels />} />

        <Route path="agent/view/bookedflights" element={<BookedFlights />} />
        <Route path="agent/view/bookedhotels" element={<BookedHotels />} />

        <Route path="/book/flight" element={<BookFlight />} />
        <Route path="/book/hotel" element={<BookHotel />} />

         <Route path="/customer/profile" element={<CustomerProfile />} />
         <Route path="/customer/updateprofile" element={<CustomerUpdateProfile />} />
          <Route path="/contact" element={<ContactUs />} />



        </Routes>

      </div>
    </div>
  )
}