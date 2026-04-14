import { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';

export default function ViewFlightBookings() {
  const [flightBookings, setFlightBookings] = useState([]);
  const [error, setError] = useState('');
  const [agentId, setAgentId] = useState(null);

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent');
    if (storedAgent) {
      const agent = JSON.parse(storedAgent);
      setAgentId(agent.id);
      fetchFlightBookings(agent.id);
    } else {
      setError('Agent not logged in.');
    }
  }, []);

  const fetchFlightBookings = async (agentId) => {
    try {
      const response = await axios.get(`${config.url}/agent/viewflightbookingsbyagent/${agentId}`);
      setFlightBookings(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch flight bookings');
      setFlightBookings([]);
    }
  };

  const updateStatus = async (bookingId, status) => {
    try {
      const response = await axios.get(`${config.url}/agent/updateflightbookingstatus`, {
        params: {
          id: bookingId,
          status: status
        }
      });
      alert(response.data);
      fetchFlightBookings(agentId); 
    } catch (err) {
      alert('Failed to update booking status');
      console.error(err);
    }
  };


  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center', textDecoration: 'underline' }}>My Flight Bookings</h3>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {flightBookings.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No flight bookings available.</p>
      ) : (
        <table style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
          <thead style={{ backgroundColor: '#f2f2f2' }}>
            <tr>
              <th>Booking ID</th>
              <th>Flight No</th>
              <th>Flight Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Customer Name</th>
              <th>Customer Email</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Booking Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {flightBookings.map((booking, index) => (
              <tr key={index}>
                <td>{booking.id}</td>
                <td>{booking.flight?.flightNo}</td>
                <td>{booking.flight?.name}</td>
                <td>{booking.flight?.source}</td>
                <td>{booking.flight?.destination}</td>
                <td>{booking.customer?.name}</td>
                <td>{booking.customer?.email}</td>
                <td>{booking.flight.totalSeats}</td>
                <td>{booking.status}</td>
                <td>{new Date(booking.bookingTime).toLocaleString()}</td>
                <td>
                  <button
                    onClick={() => updateStatus(booking.id, 'ACCEPTED')}
                    style={{ marginRight: '5px', backgroundColor: 'green', color: 'white' }}
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(booking.id, 'REJECTED')}
                    style={{ backgroundColor: 'red', color: 'white' }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
