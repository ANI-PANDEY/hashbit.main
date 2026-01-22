import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';

// --- MOVIE DATA ---
const MOVIES = [
  { id: 1, title: "P.K", img: "https://images.filmibeat.com/ph-big/2014/12/exclusive-first-look-of-pk_141838247000.jpg" },
  { id: 2, title: "Jumanji", img: "https://m.media-amazon.com/images/M/MV5BZjI5MzdmODctYjA4NS00ZmMxLWJlOWUtOGVhMjA0OGMxMWYzXkEyXkFqcGc@._V1_.jpg" },
  { id: 3, title: "The Dark Knight", img: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg" },
  { id: 4, title: "Final Destination", img: "https://m.media-amazon.com/images/S/pv-target-images/5878b4d852a21805c08bb73b67678a84466280a1bbad8d028f9f5d6ec2d5b2dc.jpg" },
  { id: 5, title: "Lion King", img: "https://m.media-amazon.com/images/M/MV5BMjIwMjE1Nzc4NV5BMl5BanBnXkFtZTgwNDg4OTA1NzM@._V1_QL75_UX380_CR0,0,380,562_.jpg" },
  { id: 6, title: "Avatar", img: "https://m.media-amazon.com/images/M/MV5BZDYxY2I1OGMtN2Y4MS00ZmU1LTgyNDAtODA0MzAyYjI0N2Y2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 7, title: "The Matrix", img: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_QL75_UX380_CR0,0,380,562_.jpg" },
  { id: 8, title: "Gladiator", img: "https://i.ebayimg.com/images/g/EoAAAOSw5htgqj0s/s-l1200.jpg" },
];

// --- PAGE 1: FULL SCREEN GRID ---
const MovieList = () => {
  const navigate = useNavigate();
  return (
    <div style={styles.fullPageBg}>
      <header style={styles.header}>
        <h1 style={styles.logo}>MOVIE<span style={{color: '#e50914'}}>HUB</span></h1>
      </header>
      <div style={styles.gridContainer}>
        {MOVIES.map(movie => (
          <div key={movie.id} style={styles.movieCard} onClick={() => navigate(`/movie/${movie.id}`)}>
            <img src={movie.img} alt={movie.title} style={styles.poster} />
            <div style={styles.cardOverlay}>
              <h3 style={styles.cardTitle}>{movie.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- PAGE 2: DETAILS ---
const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = MOVIES.find(m => m.id === parseInt(id));

  return (
    <div style={styles.centerFlexPage}>
      <div style={styles.detailBox}>
        <img src={movie?.img} style={styles.detailPoster} alt="poster" />
        <div style={styles.detailText}>
          <h1>{movie?.title}</h1>
          <p style={{color: '#ccc', margin: '20px 0'}}>Experience {movie?.title} in the highest resolution. Select your seats now for the upcoming show.</p>
          <button style={styles.primaryBtn} onClick={() => navigate('/book')}>Book Seat</button>
          <button style={styles.secondaryBtn} onClick={() => navigate('/')}>Back to List</button>
        </div>
      </div>
    </div>
  );
};

// --- PAGE 3: FORM ---
const BookingForm = ({ setBookingData }) => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const navigate = useNavigate();

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onConfirm = (e) => {
    e.preventDefault();
    setBookingData(formData); // Sends data to App state
    navigate('/confirmation');
  };

  return (
    <div style={styles.centerFlexPage}>
      <form style={styles.whiteForm} onSubmit={onConfirm}>
        <h2 style={{color: '#333', marginBottom: '20px'}}>Contact Information</h2>
        <input name="name" placeholder="Full Name" required style={styles.input} onChange={handleInput} />
        <input name="email" type="email" placeholder="Email" required style={styles.input} onChange={handleInput} />
        <input name="mobile" type="tel" placeholder="Mobile" required style={styles.input} onChange={handleInput} />
        <button type="submit" style={styles.primaryBtn}>Confirm Booking</button>
      </form>
    </div>
  );
};

// --- PAGE 4: CONFIRMATION ---
const Confirmation = ({ bookingData }) => {
  const [bId] = useState("ID-" + Math.random().toString(36).substring(2, 8).toUpperCase());

  return (
    <div style={styles.centerFlexPage}>
      <div style={styles.confirmCard}>
        <h2 style={{color: '#28a745'}}>Booking Confirmed!</h2>
        <div style={styles.ticketInfo}>
          <p><strong>Booking ID:</strong> <span style={{color: '#e50914'}}>{bId}</span></p>
          <p><strong>Name:</strong> {bookingData.name}</p>
          <p><strong>Email:</strong> {bookingData.email}</p>
          <p><strong>Mobile:</strong> {bookingData.mobile}</p>
        </div>
        <button style={styles.primaryBtn} onClick={() => window.location.href = '/'}>Done</button>
      </div>
    </div>
  );
};

// --- MAIN APP (State Management) ---
export default function App() {
  const [bookingData, setBookingData] = useState({ name: '', email: '', mobile: '' });

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/book" element={<BookingForm setBookingData={setBookingData} />} />
        <Route path="/confirmation" element={<Confirmation bookingData={bookingData} />} />
      </Routes>
    </Router>
  );
}

// --- ALL-IN-ONE STYLES ---
const styles = {
  fullPageBg: { width: '100vw', minHeight: '100vh', backgroundColor: '#141414', margin: 0, padding: 0 },
  header: { padding: '20px 5%', background: '#000', borderBottom: '1px solid #333' },
  logo: { color: '#fff', fontSize: '1.8rem', letterSpacing: '2px' },
  gridContainer: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(4, 1fr)', 
    gap: '20px', 
    padding: '40px 5%', 
    maxWidth: '1400px', 
    margin: '0 auto' 
  },
  movieCard: { position: 'relative', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', transition: '0.3s' },
  poster: { width: '100%', aspectRatio: '2/3', objectFit: 'cover', display: 'block' },
  cardOverlay: { position: 'absolute', bottom: 0, width: '100%', background: 'linear-gradient(transparent, #000)', padding: '20px' },
  cardTitle: { color: '#fff', textAlign: 'center', fontSize: '1rem' },
  centerFlexPage: { width: '100vw', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#141414' },
  detailBox: { display: 'flex', gap: '30px', background: '#1f1f1f', padding: '30px', borderRadius: '20px', color: '#fff', maxWidth: '800px' },
  detailPoster: { width: '250px', borderRadius: '10px' },
  detailText: { display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  whiteForm: { background: '#fff', padding: '40px', borderRadius: '15px', width: '350px', display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '5px', border: '1px solid #ccc' },
  primaryBtn: { padding: '12px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  secondaryBtn: { marginTop: '10px', background: 'transparent', color: '#aaa', border: '1px solid #aaa', padding: '10px', cursor: 'pointer' },
  confirmCard: { background: '#fff', padding: '40px', borderRadius: '15px', textAlign: 'center', width: '380px' },
  ticketInfo: { textAlign: 'left', margin: '20px 0', padding: '15px', border: '1px dashed #ddd', lineHeight: '2' }
};