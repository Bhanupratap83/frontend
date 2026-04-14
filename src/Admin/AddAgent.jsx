import { useState } from 'react';
import axios from 'axios';
import config from '../config';
import './admin.css';

export default function AddAgent() {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    dob: '',
    email: '',
    username: '',
    password: '',
    mobileno: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleCase = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.toUpperCase() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${config.url}/admin/add/agent`, formData);
      if (response.status === 200) {
        setMessage(response.data);
        setError('');
        setFormData({
          name: '',
          gender: '',
          dob: '',
          email: '',
          username: '',
          password: '',
          mobileno: ''
        });
      }
    } catch (error) {
      setMessage('');
      if (error.response)
        setError(error.response.data);
      else
        setError('An unexpected error occurred.');
    }
  };

  return (
    <div className="form-container">
        <h3 className="form-heading">Add Agent</h3>
        {
            message ?
            <p className="text-success">{message}</p> :
            <p className="text-danger">{error}</p>
        }
      <div className="card form-card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" id="name" value={formData.name} onChange={handleChange} onKeyUp={handleCase} required className="form-control" />
          </div>
          <div className="form-group">
            <label>Gender</label>
            <select id="gender" value={formData.gender} onChange={handleChange} required className="form-control">
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" id="dob" value={formData.dob} onChange={handleChange} required className="form-control" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} required className="form-control" />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input type="text" id="username" value={formData.username} onChange={handleChange} required className="form-control" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" id="password" value={formData.password} onChange={handleChange} required className="form-control" />
          </div>
          <div className="form-group">
            <label>Mobile No</label>
            <input type="number" id="mobileno" value={formData.mobileno} onChange={handleChange} required className="form-control" />
          </div>
          <div className="form-group full-width">
            <button type="submit" className="submit-btn">Add Agent</button>
          </div>
        </form>
      </div>
    </div>
  );
}
