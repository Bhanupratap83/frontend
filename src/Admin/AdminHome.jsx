import React, { useEffect, useState } from 'react';
import './admin.css';
import axios from 'axios';
import config from '../config';

function AdminHome() {

    const [customerCount, setCustomerCount] = useState(0);
    const [agentCount, setAgentCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const customerRes = await axios.get(`${config.url}/admin/customercount`);
        const agentRes = await axios.get(`${config.url}/admin/agentcount`);

        setCustomerCount(customerRes.data);
        setAgentCount(agentRes.data);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h2>Welcome to Admin Dashboard</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', marginTop: '30px', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '25px', width: '200px' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Customers</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#007bff' }}>{customerCount}</p>
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '25px', width: '200px' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Agents</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#28a745' }}>{agentCount}</p>
        </div>
      </div>
    </div>

  )
}

export default AdminHome
