import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '../config';

export default function AgentProfile() {
  const [agent, setAgent] = useState(null);

  useEffect(() => {
    const storedAgent = sessionStorage.getItem('agent');
    if (storedAgent) {
      const id = JSON.parse(storedAgent).id;

      axios
        .get(`${config.url}/agent/getbyid/${id}`)
        .then(response => {
          setAgent(response.data);
        })
        .catch(error => {
          console.error('Error fetching agent data:', error);
        });
    }
  }, []);

  if (!agent) {
    return <div>Loading profile...</div>;
  }

  return (
    <div>
      <h2>Agent Profile</h2>
      <table border="1">
        <tbody>
          <tr>
            <td>Name</td>
            <td>{agent.name}</td>
          </tr>
          <tr>
            <td>Gender</td>
            <td>{agent.gender}</td>
          </tr>
          <tr>
            <td>Date of Birth</td>
            <td>{agent.dob}</td>
          </tr>
          <tr>
            <td>Email</td>
            <td>{agent.email}</td>
          </tr>
          <tr>
            <td>Username</td>
            <td>{agent.username}</td>
          </tr>
          <tr>
            <td>Mobile No</td>
            <td>{agent.mobileno}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
