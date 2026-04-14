import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

export default function BookedHotels() {
  const [bookedHotels, setBookedHotels] = useState([]);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const fetchBookedHotels = async () => {
      const storedCustomer = sessionStorage.getItem('customer');
      if (storedCustomer) {
        const customerData = JSON.parse(storedCustomer);
        setCustomer(customerData);
        try {
          const response = await axios.get(`${config.url}/customer/hotel-bookings/${customerData.id}`);
          setBookedHotels(response.data);
        } catch (error) {
          console.error('Error fetching hotel bookings:', error);
        }
      } else {
        alert('Please log in to view your hotel bookings.');
      }
    };

    fetchBookedHotels();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center', textDecoration: 'underline' }}>Your Hotel Bookings</h3>
      {customer ? (
        <div>
          <table style={{ width: '100%', textAlign: 'center', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f2f2f2' }}>
              <tr>
                <th>Booking ID</th>
                <th>Hotel Name</th>
                <th>Location</th>
                <th>Check-In Date</th>
                <th>Check-Out Date</th>
                <th>Status</th>
                <th>Booking Time</th>
              </tr>
            </thead>
            <tbody>
              {
                bookedHotels.length > 0 ? bookedHotels.map((booking, index) => (
                  <tr key={index}>
                    <td>{booking.id}</td>
                    <td>{booking.hotel.name}</td>
                    <td>{booking.hotel.location}</td>
                    <td>{booking.checkInDate}</td>
                    <td>{booking.checkOutDate}</td>
                    <td>{booking.status}</td>
                    <td>{new Date(booking.bookingTime).toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="8">No hotel bookings found.</td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      ) : (
        <p>Loading customer details...</p>
      )}
    </div>
  );
}
