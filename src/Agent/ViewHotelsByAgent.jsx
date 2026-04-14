import { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';

export default function ViewHotelsByAgent() {
  const [hotels, setHotels] = useState([]);
  const [error, setError] = useState('');
  const [agentId, setAgentId] = useState(null);

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent');
    if (storedAgent) {
      const agent = JSON.parse(storedAgent);
      setAgentId(agent.id);
      fetchHotels(agent.id);
    }
  }, []);

  const fetchHotels = async (agentId) => {
    try {
      const response = await axios.get(`${config.url}/agent/view/hotels/byagent/${agentId}`);
      setHotels(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch your hotels');
      setHotels([]);
    }
  };

  return (
    <div>
      <h3 style={{ textAlign: "center", textDecoration: "underline" }}>My Hotels</h3>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {hotels.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No hotels added yet.</p>
      ) : (
        <table style={{ margin: '0 auto', width: '90%', textAlign: 'left' }}>
          <thead>
            <tr>
              <th>Hotel ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Total Rooms</th>
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel.id}>
                <td>{hotel.id}</td>
                <td>{hotel.name}</td>
                <td>{hotel.location}</td>
                <td>{hotel.totalRooms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
