import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

export default function BookedFlights() {
  const [bookedFlights, setBookedFlights] = useState([]);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const fetchBookedFlights = async () => {
      const storedCustomer = sessionStorage.getItem('customer');
      if (storedCustomer) {
        const customerData = JSON.parse(storedCustomer);
        setCustomer(customerData);
        try {
          const response = await axios.get(`${config.url}/customer/bookings/${customerData.id}`);
          setBookedFlights(response.data);
        } catch (error) {
          console.error('Error fetching booked flights:', error);
        }
      } else {
        alert('Please log in to view your booked flights.');
      }
    };

    fetchBookedFlights();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center', textDecoration: 'underline' }}>Flight Bookings</h3>
      {customer ? (
        <div>
          <table style={{ width: '100%', textAlign: 'center', marginBottom: '30px' }}>
            <thead style={{ backgroundColor: '#f2f2f2' }}>
              <tr>
                <th>Booking ID</th>
                <th>Flight Number</th>
                <th>Flight Name</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Booking Status</th>
                <th>Booked On</th>
              </tr>
            </thead>
            <tbody>
              {
                bookedFlights.length > 0 ? bookedFlights.map((booking, index) => (
                  <tr key={index}>
                    <td>{booking.id}</td>
                    <td>{booking.flight.flightNo}</td>
                    <td>{booking.flight.name}</td>
                    <td>{booking.flight.source}</td>
                    <td>{booking.flight.destination}</td>
                    <td>{booking.status}</td>
                    <td>{new Date(booking.bookingTime).toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="9">No flight bookings found.</td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      ) : (
        <p>Loading your customer details...</p>
      )}
    </div>
  );
}
