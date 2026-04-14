import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

export default function AddHotel() {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    totalRooms: 0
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

    const hotelData = {
      ...formData,
      agent: { id: agent.id }
    };

    try {
      const response = await axios.post(`${config.url}/agent/add/hotel`, hotelData);

      // ✅ SAFELY extract message from response
      const successMsg = typeof response.data === 'string' 
        ? response.data 
        : response.data.message || "Hotel added successfully!";
        
      setMessage(successMsg);
      setError('');
      setFormData({
        name: '',
        location: '',
        totalRooms: 0
      });

    } catch (error) {
      setMessage('');
      
      // ✅ SAFELY extract error message
      const errorMsg = error.response?.data?.message || "An unexpected error occurred.";
      setError(errorMsg);
    }
  };

  return (
    <div>
      <h3 style={{ textAlign: "center", textDecoration: "underline" }}>Add New Hotel</h3>

      {message && (
        <p style={{ textAlign: "center", color: "green", fontWeight: "bolder" }}>
          {message}
        </p>
      )}
      {error && (
        <p style={{ textAlign: "center", color: "red", fontWeight: "bolder" }}>
          {error}
        </p>
      )}

      <center>
        <form style={{ width: 500 }} onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td><label htmlFor="name">Hotel Name</label></td>
                <td><input type="text" id="name" value={formData.name} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="location">Location</label></td>
                <td><input type="text" id="location" value={formData.location} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td><label htmlFor="totalRooms">Total Rooms</label></td>
                <td><input type="number" id="totalRooms" value={formData.totalRooms} onChange={handleChange} required /></td>
              </tr>
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  <button type="submit">Add Hotel</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </center>
    </div>
  );
}
