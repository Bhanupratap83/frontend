import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import config from '../config';

export default function BookHotel() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const hotelId = queryParams.get('hotelId');

  const [customer, setCustomer] = useState(null);
  const [formData, setFormData] = useState({
    checkinDate: '',
    checkoutDate: '',
    totalRooms: 1
  });

  useEffect(() => {
    const storedCustomer = sessionStorage.getItem("customer");
    if (storedCustomer) {
      setCustomer(JSON.parse(storedCustomer));
    } else {
      alert("Customer not logged in!");
      navigate('/customerlogin');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingData = {
      hotel: { id: hotelId },
      customer: { id: customer.id },
      ...formData,
      status: "Confirmed"
    };

    try {
      const response = await fetch(`${config.url}/customer/book-hotel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        alert("Hotel booked successfully!");
        navigate('/bookedhotels');
      } else {
        alert("Failed to book hotel.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center' }}>Book Hotel</h3>
      <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: 'auto' }}>
        <div>
          <label>Check-In Date: </label>
          <input
            type="date"
            name="checkinDate"
            value={formData.checkinDate}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Check-Out Date: </label>
          <input
            type="date"
            name="checkoutDate"
            value={formData.checkoutDate}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>No. of Rooms: </label>
          <input
            type="number"
            name="totalRooms"
            min="1"
            value={formData.totalRooms}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button type="submit">Confirm Booking</button>
        </div>
      </form>
    </div>
  );
}
