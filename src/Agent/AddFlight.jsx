import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

export default function AddFlight() {
  const [formData, setFormData] = useState({
    flightNo: '',
    name: '',
    source: '',
    destination: '',
    startTime: '',
    endTime: '',
    totalSeats: ''
  });

  const [agent, setAgent] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent');
    if (storedAgent) {
      setAgent(JSON.parse(storedAgent));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const flightData = {
  ...formData,
  agent: { id: agent.id }
};


    try {
      const response = await axios.post(`${config.url}/agent/add/flight`, flightData);
      if (response.status === 200) {
        setMessage(response.data);
        setError('');
        setFormData({
          flightNo: '',
          name: '',
          source: '',
          destination: '',
          startTime: '',
          endTime: '',
          totalSeats: ''
        });
      }
    } catch (error) {
      setMessage('');
      if (error.response) {
        setError(error.response.data);
      } else {
        setError("An unexpected error occurred.");
      }
    }
  };

  return (
    <div>
      <h3 style={{ textAlign: "center", textDecoration: "underline" }}>Add New Flight</h3>
      {
        message ?
          <p style={{ textAlign: "center", color: "green", fontWeight: "bolder" }}>{message}</p> :
          <p style={{ textAlign: "center", color: "red", fontWeight: "bolder" }}>{error}</p>
      }
      <center>
        <form style={{ width: 500 }} onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td><label htmlFor="flightNo">Flight No</label></td>
                <td><input type="text" id="flightNo" value={formData.flightNo} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="name">Name</label></td>
                <td><input type="text" id="name" value={formData.name} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="source">Source</label></td>
                <td><input type="text" id="source" value={formData.source} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="destination">Destination</label></td>
                <td><input type="text" id="destination" value={formData.destination} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="startTime">Start Date & Time</label></td>
                <td><input type="text" id="startTime" value={formData.startTime} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="endTime">End Date & Time</label></td>
                <td><input type="text" id="endTime" value={formData.endTime} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="totalSeats">Total Seats</label></td>
                <td><input type="number" id="totalSeats" value={formData.totalSeats} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  <button type="submit">Add Flight</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </center>
    </div>
  );
}
