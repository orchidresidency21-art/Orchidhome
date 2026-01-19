'use client';

import { useState, useEffect } from 'react';
import { Loader, Check } from 'lucide-react';

export default function BookingPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    withKitchen: false
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, submitting, success, error

  useEffect(() => {
    fetch('/api/rooms')
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, []);

  const handleBookClick = (room) => {
    setSelectedRoom(room);
    setFormData(prev => ({ ...prev, withKitchen: false }));
    setSubmitStatus('idle');
    // Scroll to form if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to get today's date in YYYY-MM-DD format
  const getTodayString = () => {
    return new Date().toISOString().split('T')[0];
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Auto-adjust Check-out if it becomes invalid
    if (name === 'checkIn') {
      setFormData(prev => {
        const newCheckIn = value;
        let newCheckOut = prev.checkOut;
        if (newCheckOut && newCheckOut <= newCheckIn) {
          // Reset checkout if it's before or same as new checkin
          newCheckOut = '';
        }
        return { ...prev, [name]: value, checkOut: newCheckOut };
      });
    } else {
      setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const calculateTotal = () => {
    if (!formData.checkIn || !formData.checkOut || !selectedRoom) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);

    if (end <= start) return 0;

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 0;

    let dailyRate = selectedRoom.price;
    if (formData.withKitchen && selectedRoom.kitchenAvailable) {
      dailyRate += selectedRoom.kitchenPrice;
    }

    return dailyRate * diffDays;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    // Validation
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      alert('Check-out date must be after Check-in date.');
      return;
    }

    setSubmitStatus('submitting');

    const total = calculateTotal();

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          roomId: selectedRoom.id,
          roomName: selectedRoom.name,
          bookingTotal: total
        })
      });

      if (res.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', checkIn: '', checkOut: '', withKitchen: false });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  if (loading) return <div className="loading"><Loader className="spin" /> Loading rooms...</div>;

  return (
    <div className="booking-page container">
      <h1>Book Your Stay</h1>

      {/* Booking Form Overlay / Section */}
      {selectedRoom && submitStatus !== 'success' && (
        <div className="booking-form-section">
          <h2>Booking: {selectedRoom.name}</h2>
          <div className="price-tag">
            Base Price: ₹{selectedRoom.price} / night
            {formData.withKitchen && <span className="kitchen-added"> + Kitchen (₹{selectedRoom.kitchenPrice})</span>}
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your mobile number"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Check-in Date</label>
                <input
                  type="date"
                  name="checkIn"
                  required
                  min={getTodayString()}
                  value={formData.checkIn}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Check-out Date</label>
                <input
                  type="date"
                  name="checkOut"
                  required
                  min={formData.checkIn || getTodayString()}
                  value={formData.checkOut}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {selectedRoom.kitchenAvailable && (
              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="kitchen"
                  name="withKitchen"
                  checked={formData.withKitchen}
                  onChange={handleInputChange}
                />
                <label htmlFor="kitchen">Include Kitchen Facility (+₹{selectedRoom.kitchenPrice} / night)</label>
              </div>
            )}

            {calculateTotal() > 0 && (
              <div className="total-price">
                Estimated Total: ₹{calculateTotal()}
              </div>
            )}

            <div className="form-actions">
              <button type="button" className="btn" onClick={() => setSelectedRoom(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={submitStatus === 'submitting'}>
                {submitStatus === 'submitting' ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>

            {submitStatus === 'error' && <p className="error">Booking failed. Please try again.</p>}
          </form>
        </div>
      )}

      {submitStatus === 'success' && (
        <div className="success-message">
          <Check size={50} color="green" />
          <h2>Booking Confirmed!</h2>
          <p>Thank you for booking with Orchid Residency. We will contact you shortly.</p>
          <button className="btn btn-primary" onClick={() => { setSelectedRoom(null); setSubmitStatus('idle'); }}>Book Another Room</button>
        </div>
      )}

      {/* Room List */}
      <div className="room-list">
        {rooms.map(room => (
          <div key={room.id} className="room-card">
            <img src={room.image} alt={room.name} />
            <div className="room-info">
              <h3>{room.name}</h3>
              <p className="description">{room.description}</p>
              <div className="price">₹{room.price} <span className="per-night">/ night</span></div>
              <button className="btn btn-accent" onClick={() => handleBookClick(room)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .booking-page {
          padding: 2rem 1rem;
        }

        h1 {
          text-align: center;
          color: var(--primary);
          margin-bottom: 2rem;
        }

        .loading {
          text-align: center;
          padding: 2rem;
        }

        .room-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .room-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          background: white;
          transition: shadow 0.2s;
        }

        .room-card:hover {
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .room-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .room-info {
          padding: 1.5rem;
        }

        .room-info h3 {
          margin-bottom: 0.5rem;
          color: var(--primary);
        }

        .description {
          color: #666;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .price {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: var(--accent);
        }

        .per-night {
          font-size: 0.9rem;
          color: #888;
          font-weight: normal;
        }

        /* Form Styles */
        .booking-form-section {
          background: #fff;
          border: 2px solid var(--primary);
          border-radius: 8px;
          padding: 2rem;
          margin-bottom: 3rem;
          scroll-margin-top: 100px;
        }

        .booking-form {
          margin-top: 1.5rem;
          max-width: 600px;
        }

        .form-group {
          margin-bottom: 1rem;
        }
        
        .form-row {
          display: flex;
          gap: 1rem;
        }
        
        .form-row .form-group {
          flex: 1;
        }

        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .success-message {
          text-align: center;
          padding: 3rem;
          background: #e6fffa;
          border-radius: 8px;
          margin-bottom: 2rem;
        }
        
        .error {
          color: red;
          margin-top: 1rem;
        }

        @media (max-width: 600px) {
          .form-row {
            flex-direction: column;
          }
        }
        
        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #f9f9f9;
          padding: 1rem;
          border-radius: 4px;
          margin-top: 1rem;
        }
        
        .checkbox-group input {
          width: auto;
        }

        .checkbox-group label {
          margin: 0;
          cursor: pointer;
        }

        .total-price {
          font-size: 1.2rem;
          font-weight: bold;
          color: var(--primary);
          margin-top: 1.5rem;
          text-align: right;
          padding-top: 1rem;
          border-top: 1px dashed #ccc;
        }
        
        .kitchen-added {
          color: var(--primary);
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}
