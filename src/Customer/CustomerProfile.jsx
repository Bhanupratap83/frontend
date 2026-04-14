import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';
import {Link} from 'react-router-dom'
import './customer.css'

export default function CustomerProfile() {
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const storedCustomer = sessionStorage.getItem('customer');
    if (storedCustomer) {
      const id = JSON.parse(storedCustomer).id;

      axios
        .get(`${config.url}/customer/getbyid/${id}`)
        .then(response => {
          setCustomer(response.data);
        })
        .catch(error => {
          console.error('Error fetching agent data:', error);
        });
    }
  }, []);

  if (!customer) {
    return <div>Loading profile...</div>;
  }

  return (
    <div>
    <center>
      <h2>Customer Profile</h2>
      <table border="1">
        <tbody>
          <tr>
            <td>Name</td>
            <td>{customer.name}</td>
          </tr>
          <tr>
            <td>Gender</td>
            <td>{customer.gender}</td>
          </tr>
          <tr>
            <td>Date of Birth</td>
            <td>{customer.dob}</td>
          </tr>
          <tr>
            <td>Email</td>
            <td>{customer.email}</td>
          </tr>
          <tr>
            <td>Username</td>
            <td>{customer.username}</td>
          </tr>
          <tr>
            <td>Mobile No</td>
            <td>{customer.mobileno}</td>
          </tr>
        </tbody>
      </table>

    </center>
<Link to="/customer/updateprofile" className="button-link">Update</Link>
          </div>

  );
}
