import { useEffect, useState } from 'react'
import axios from 'axios'
import config from '../config'

export default function ViewHotelBookings() {
  const [hotelBookings, setHotelBookings] = useState([])
  const [error, setError] = useState('')
  const [agentId, setAgentId] = useState(null)

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent')
    if (storedAgent) {
      const agent = JSON.parse(storedAgent)
      setAgentId(agent.id)
      fetchHotelBookings(agent.id)
    } else {
      setError('Agent not logged in.')
    }
  }, [])

  const fetchHotelBookings = async (agentId) => {
    try {
      const response = await axios.get(`${config.url}/agent/viewhotelbookingsbyagent/${agentId}`)
      setHotelBookings(response.data)
      setError('')
    } catch (err) {
      setError('Failed to fetch hotel bookings')
      setHotelBookings([])
    }
  }

  const updateStatus = async (bookingId, status) => {
    try {
      const response = await axios.get(`${config.url}/agent/updatehotelbookingstatus`, {
        params: {
          id: bookingId,
          status: status
        }
      })
      alert(response.data)
      fetchHotelBookings(agentId)
    } catch (err) {
      alert('Failed to update booking status')
      console.error(err)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center', textDecoration: 'underline' }}>My Hotel Bookings</h3>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {hotelBookings.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No hotel bookings available.</p>
      ) : (
        <table style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
          <thead style={{ backgroundColor: '#f2f2f2' }}>
            <tr>
              <th>Booking ID</th>
              <th>Hotel Name</th>
              <th>Location</th>
              <th>Customer Name</th>
              <th>Customer Email</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Rooms</th>
              <th>Status</th>
              <th>Booking Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {hotelBookings.map((booking, index) => (
              <tr key={index}>
                <td>{booking.id}</td>
                <td>{booking.hotel?.name}</td>
                <td>{booking.hotel?.location}</td>
                <td>{booking.customer?.name}</td>
                <td>{booking.customer?.email}</td>
                <td>{booking.checkInDate}</td>
                <td>{booking.checkOutDate}</td>
                <td>{booking.totalRooms}</td>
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
  )
}
