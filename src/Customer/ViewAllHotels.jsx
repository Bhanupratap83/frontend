import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import config from '../config';
import axios from 'axios';

export default function ViewAllHotels() {
  const [hotels, setHotels] = useState([]);
  const [searchTerms, setSearchTerms] = useState({
    hotelId: '',
    hotelName: '',
    location: '',
    totalRooms: ''
  });

  const [checkInDates, setCheckInDates] = useState({});
  const [checkOutDates, setCheckOutDates] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllHotels();
  }, []);

  const fetchAllHotels = async () => {
    try {
      const response = await axios.get(`${config.url}/customer/hotels`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    }
  };

  const handleBookClick = async (hotelId) => {
    const customer = JSON.parse(sessionStorage.getItem("customer"));
    if (!customer || !customer.id) {
      alert("Customer not logged in");
      navigate('/customerlogin');
      return;
    }

    const checkInDate = checkInDates[hotelId];
    const checkOutDate = checkOutDates[hotelId];

    if (!checkInDate || !checkOutDate) {
      alert("Please enter both check-in and check-out dates.");
      return;
    }

    const bookingDetails = {
      hotel: { id: hotelId },
      customer: { id: customer.id },
      checkInDate,
      checkOutDate,
      totalRooms: 1,
      status: "BOOKED",
      bookingTime: new Date().toISOString()
    };

    try {
      await axios.post(`${config.url}/customer/book-hotel`, bookingDetails);
      alert("Hotel booked successfully!");
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed");
    }
  };

  const handleSearchChange = (e, field) => {
    setSearchTerms(prev => ({ ...prev, [field]: e.target.value }));
  };

  const filteredHotels = hotels.filter(hotel =>
    hotel.id.toString().includes(searchTerms.hotelId) &&
    hotel.name.toLowerCase().includes(searchTerms.hotelName.toLowerCase()) &&
    hotel.location.toLowerCase().includes(searchTerms.location.toLowerCase()) &&
    hotel.totalRooms.toString().includes(searchTerms.totalRooms)
  );

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center' }}>Available Hotels</h3>
      <table style={{ width: '100%', textAlign: 'center', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>Hotel ID</th>
            <th>Hotel Name</th>
            <th>Location</th>
            <th>Available Rooms</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Action</th>
          </tr>
          <tr>
            <th><input type="text" placeholder="Search ID" onChange={e => handleSearchChange(e, 'hotelId')} /></th>
            <th><input type="text" placeholder="Search Name" onChange={e => handleSearchChange(e, 'hotelName')} /></th>
            <th><input type="text" placeholder="Search Location" onChange={e => handleSearchChange(e, 'location')} /></th>
            <th><input type="text" placeholder="Search Rooms" onChange={e => handleSearchChange(e, 'totalRooms')} /></th>
            <th></th>
            <th></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredHotels.length > 0 ? (
            filteredHotels.map(hotel => (
              <tr key={hotel.id}>
                <td>{hotel.id}</td>
                <td>{hotel.name}</td>
                <td>{hotel.location}</td>
                <td>{hotel.totalRooms}</td>
                <td>
                  <input
                    type="text"
                    placeholder="YYYY-MM-DD TIME"
                    value={checkInDates[hotel.id] || ''}
                    onChange={e => setCheckInDates(prev => ({ ...prev, [hotel.id]: e.target.value }))}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    placeholder="YYYY-MM-DD TIME"
                    value={checkOutDates[hotel.id] || ''}
                    onChange={e => setCheckOutDates(prev => ({ ...prev, [hotel.id]: e.target.value }))}
                  />
                </td>
                <td>
                  <button onClick={() => handleBookClick(hotel.id)}>Book</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No matching hotels found.</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}
