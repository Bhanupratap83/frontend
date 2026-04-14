import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import config from '../config';
import axios from 'axios';

export default function ViewAllFlights() {
  const [flights, setFlights] = useState([]);
  const [searchTerms, setSearchTerms] = useState({
    flightNo: '',
    agentName: '',
    flightName: '',
    source: '',
    destination: '',
    startTime: '',
    endTime: '',
    totalSeats: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchAllFlights();
  }, []);

  const fetchAllFlights = async () => {
  try {
    const response = await axios.get(`${config.url}/customer/flights`);
    setFlights(response.data);
  } catch (error) {
    console.error('Error fetching flights:', error);
  }
};


  const handleBookClick = async (flightNo) => {
  const customer = JSON.parse(sessionStorage.getItem("customer"));
  if (!customer || !customer.id) {
    alert("Customer not logged in");
    return;
  }

  const bookingDetails = {
    flight: { flightNo: flightNo },
    customer: { id: customer.id },
    totalseats: 1,
    status: "BOOKED",
    bookingTime: new Date().toISOString()
  };

  try {
    const response = await axios.post(`${config.url}/customer/book-flight`, bookingDetails);
    alert("Flight booked successfully!");
  } catch (error) {
    console.error("Booking failed:", error);
    alert("Booking failed");
  }
};


  const handleSearchChange = (e, field) => {
    setSearchTerms(prev => ({ ...prev, [field]: e.target.value }));
  };

  const filteredFlights = flights.filter(flight => {
    return (
      flight.flightNo.toLowerCase().includes(searchTerms.flightNo.toLowerCase()) &&
      flight.agent.name.toLowerCase().includes(searchTerms.agentName.toLowerCase()) &&
      flight.name.toLowerCase().includes(searchTerms.flightName.toLowerCase()) &&
      flight.source.toLowerCase().includes(searchTerms.source.toLowerCase()) &&
      flight.destination.toLowerCase().includes(searchTerms.destination.toLowerCase()) &&
      flight.startTime.toLowerCase().includes(searchTerms.startTime.toLowerCase()) &&
      flight.endTime.toLowerCase().includes(searchTerms.endTime.toLowerCase()) &&
      flight.totalSeats.toString().includes(searchTerms.totalSeats)
    );
  });

  return (
    <div className="event-container">
      <h3 className="event-heading">Available Flights</h3>
      <table className="event-table">
        <thead>
          <tr>
            <th>Flight No</th>
            <th>Agent Name</th>
            <th>Flight Name</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Total Seats</th>
            <th>Action</th>
          </tr>
          <tr>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'flightNo')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'agentName')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'flightName')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'source')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'destination')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'startTime')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'endTime')} /></th>
            <th><input type="text" placeholder="Search..." onChange={e => handleSearchChange(e, 'totalSeats')} /></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredFlights.length > 0 ? (
            filteredFlights.map(flight => (
              <tr key={flight.flightNo}>
                <td>{flight.flightNo}</td>
                <td>{flight.agent.name}</td>
                <td>{flight.name}</td>
                <td>{flight.source}</td>
                <td>{flight.destination}</td>
                <td>{flight.startTime}</td>
                <td>{flight.endTime}</td>
                <td>{flight.totalSeats}</td>
                <td>
                  <button className="book-button" onClick={() => handleBookClick(flight.flightNo)}>Book</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No matching flights found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}