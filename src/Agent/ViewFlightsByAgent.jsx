import { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';

export default function ViewFlightsByAgent() {
  const [flights, setFlights] = useState([]);
  const [error, setError] = useState('');
  const [agentId, setAgentId] = useState(null);

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent');
    if (storedAgent) {
      const agent = JSON.parse(storedAgent);
      setAgentId(agent.id);
      fetchFlights(agent.id);
    }
  }, []);

  const fetchFlights = async (agentId) => {
    try {
      const response = await axios.get(`${config.url}/agent/view/flight/byagent/${agentId}`);
      setFlights(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch your flights');
      setFlights([]);
    }
  };

  return (
    <div>
      <h3 style={{ textAlign: "center", textDecoration: "underline" }}>My Flights</h3>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {flights.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No flights added yet.</p>
      ) : (
        <table style={{ margin: '0 auto', width: '90%', textAlign: 'left' }}>
          <thead>
            <tr>
              <th>Flight No</th>
              <th>Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Total Seats</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((flight) => (
              <tr key={flight.flightNo}>
                <td>{flight.flightNo}</td>
                <td>{flight.name}</td>
                <td>{flight.source}</td>
                <td>{flight.destination}</td>
                <td>{flight.startTime}</td>
                <td>{flight.endTime}</td>
                <td>{flight.totalSeats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
