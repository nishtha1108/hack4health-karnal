import { useState } from 'react';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [showSlots, setShowSlots] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]); // FIXED #1

  const searchDoctors = () => {
    const mockDoctors = [
      { id: 1, name: 'Dr. Sanjay Gupta', specialty: 'Cardiologist', hospital: 'Park Hospital Sector 45', hospitalUrl: 'https://www.parkhospital.in', location: 'Sector 45, Karnal', distance: '2.1 km', fee: 1000, rating: 4.9, verified: true, image: '👨‍⚕️' },
      { id: 2, name: 'Dr. Anjali Sharma', specialty: 'Cardiologist', hospital: 'Amritdhara My Hospital', hospitalUrl: 'https://hospitalamritdhara.com', location: 'ITI Chowk, Karnal', distance: '1.5 km', fee: 800, rating: 4.7, verified: true, image: '👩‍⚕️' },
      { id: 3, name: 'Dr. Vikram Singh', specialty: 'Orthopedic Surgeon', hospital: 'Virk Multispeciality Hospital', hospitalUrl: 'https://virkhospitals.com', location: 'GT Road Karnal', distance: '3.2 km', fee: 900, rating: 4.8, verified: true, image: '🦴' },
      { id: 4, name: 'Dr. Priya Mehra', specialty: 'Gynaecologist', hospital: 'Global Cradle Hospital', hospitalUrl: 'https://globalcradle.com', location: 'Sector 13, Karnal', distance: '2.5 km', fee: 850, rating: 4.9, verified: true, image: '👩‍⚕️' },
      { id: 5, name: 'Dr. NP Rawal', specialty: 'Neurologist', hospital: 'NP Rawal Hospitals', hospitalUrl: 'https://nprawal.com', location: 'Karnal', distance: '3.5 km', fee: 1200, rating: 4.8, verified: true, image: '🧠' },
      { id: 6, name: 'Dr. Rajesh Kumar', specialty: 'General Physician', hospital: 'Surya Hospital', hospitalUrl: 'https://suryahospital.co.in', location: 'Karnal', distance: '4.1 km', fee: 600, rating: 4.6, verified: true, image: '👨‍⚕️' },
      { id: 7, name: 'Dr. Amit Heart', specialty: 'Cardiologist', hospital: 'Kalp Multi Specialist Hospital', hospitalUrl: 'https://kalphospital.com', location: 'Sector 12 Karnal', distance: '1.8 km', fee: 1100, rating: 4.7, verified: true, image: '❤️' },
      { id: 8, name: 'Dr. Neha Aggarwal', specialty: 'Pediatrician', hospital: 'Aggarwal Hospital', hospitalUrl: 'https://aggarwalhospital.in', location: 'Karnal', distance: '2.9 km', fee: 700, rating: 4.9, verified: true, image: '👶' },
    ];

    setDoctors(mockDoctors
      .filter(d => 
        d.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.hospital.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
    );
  };

  return (
    <div className="App">
      <header className="hero">
        <div className="hero-content">
          <h1>🏥 Hack4Health</h1>
          <p>Find Top Doctors in Karnal • Instant Booking • 24/7 Support</p>
        </div>
      </header>

      <main className="container">
        <div className="search-section">
          <div className="search-card">
            <input 
              type="text" 
              placeholder="🔍 Search Cardiology, Park Hospital, Dr. Sanjay..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button onClick={searchDoctors} className="search-btn">Search Doctors</button>
          </div>
        </div>

        <section className="doctors-grid">
          {doctors.map(doctor => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-avatar">{doctor.image}</div>
              <div className="doctor-info">
                <h3>{doctor.name}</h3>
                <div className="specialty">{doctor.specialty}</div>
                <div className="hospital">{doctor.hospital}</div>
                <div className="details">
                  <span>{doctor.distance} away</span> • <span>₹{doctor.fee.toLocaleString()}</span>
                </div>
                <div className="rating">
                  ⭐ {doctor.rating} 
                  {doctor.verified && <span className="verified">✅ Verified</span>}
                </div>
              </div>
              <div className="doctor-actions">
                <button className="visit-btn" onClick={() => window.open(doctor.hospitalUrl, '_blank')}>
                  🌐 Visit Hospital
                </button>
                <button className="map-btn" onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(doctor.hospital + ', Karnal')}`, '_blank')}>
                  🗺️ Get Directions
                </button>
                <button 
                  className="book-btn" 
                  onClick={() => {
                    setSelectedDoctor(doctor);
                    setShowSlots(true);
                  }}
                >
                  📅 Book Appointment
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 MediConnect Karnal. Serving Panipat & Karnal.</p>
      </footer>

      {/* SLOTS MODAL - FIXED #2 */}
      {showSlots && selectedDoctor && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>⏰ Select Time Slot</h2>
            <h3>{selectedDoctor.name}</h3>
            <div className="slot-grid">
              {['10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '6:00 PM'].map(slot => {
                const isBooked = bookedSlots.some(bs => 
                  bs.doctorId === selectedDoctor.id && bs.slot === slot
                );
                if (isBooked) return <button key={slot} className="slot-btn booked" disabled>🔒 {slot}</button>;
                return (
                  <button 
                    key={slot}
                    className={`slot-btn ${selectedSlot === slot ? 'selected' : ''}`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            <div className="modal-actions">
              <button 
                className="cancel-btn"
                onClick={() => {
                  setShowSlots(false);
                  setSelectedSlot('');
                }}
              >
                Cancel
              </button>
              {selectedSlot && (
                <button 
                  className="confirm-btn"
                  onClick={() => {
                    setBookedSlots([...bookedSlots, {doctorId: selectedDoctor.id, slot: selectedSlot}]);
                    alert(`✅ Booked with ${selectedDoctor.name}\n📅 Tomorrow at ${selectedSlot}\n🏥 ${selectedDoctor.hospital}\n🗺️ Directions: https://maps.google.com/?q=${encodeURIComponent(selectedDoctor.hospital + ', Karnal')}\n📱 Reminder sent! (1hr before)`);
                    setShowSlots(false);
                    setSelectedSlot('');
                  }}
                >
                  Confirm Booking
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
