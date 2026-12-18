
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const AUTH_TOKEN_STORAGE_KEY = "stayease.authToken";
const CURRENT_USER_STORAGE_KEY = "stayease.currentUser";

const hotels = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    location: "Chennai, Tamil Nadu",
    price: 3500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    type: "Luxury Hotel"
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Pondicherry",
    price: 4200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    type: "Beach Resort"
  },
  {
    id: 3,
    name: "Mountain Escape",
    location: "Ooty, Tamil Nadu",
    price: 2800,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
    type: "Nature Resort"
  },
  {
    id: 4,
    name: "Royal Heritage Stay",
    location: "Madurai, Tamil Nadu",
    price: 3000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    type: "Heritage Hotel"
  },
  {
    id: 5,
    name: "Coastal Pearl Resort",
    location: "Kanyakumari, Tamil Nadu",
    price: 3200,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
    type: "Sea View Resort"
  },
  {
    id: 6,
    name: "Hilltop Garden Inn",
    location: "Kodaikanal, Tamil Nadu",
    price: 2600,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    type: "Hill Station Hotel"
  },
  {
    id: 7,
    name: "Palm Grove Retreat",
    location: "Mahabalipuram, Tamil Nadu",
    price: 3900,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    type: "Beach Resort"
  },
  {
    id: 8,
    name: "Temple City Suites",
    location: "Thanjavur, Tamil Nadu",
    price: 2400,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
    type: "City Hotel"
  },
  {
    id: 9,
    name: "Blue Lagoon Stay",
    location: "Rameswaram, Tamil Nadu",
    price: 3100,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    type: "Boutique Hotel"
  },
  {
    id: 10,
    name: "Forest Canopy Lodge",
    location: "Valparai, Tamil Nadu",
    price: 2900,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
    type: "Nature Resort"
  },
  {
    id: 11,
    name: "The Riverfront Hotel",
    location: "Trichy, Tamil Nadu",
    price: 2700,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
    type: "Business Hotel"
  },
  {
    id: 12,
    name: "Sunset Cove Resort",
    location: "ECR, Chennai",
    price: 4400,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
    type: "Luxury Resort"
  }
];

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const text = await response.text();
  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data.message || "Unable to connect to the server.");
  }

  return data;
}

function App() {
  const [activePage, setActivePage] = useState("home");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [filtered, setFiltered] = useState(hotels);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (!token) return;

    let cancelled = false;

    apiRequest("/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(data => {
        if (cancelled) return;
        localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(data.user));
        setCurrentUser(data.user);
      })
      .catch(error => {
        if (cancelled) return;
        localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
        localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
        setCurrentUser(null);
        setAuthError(
          error instanceof Error
            ? `Saved session expired: ${error.message}`
            : "Saved session expired. Please sign in again."
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function searchHotels() {
    const results = hotels.filter(hotel =>
      hotel.location.toLowerCase().includes(destination.toLowerCase()) ||
      hotel.name.toLowerCase().includes(destination.toLowerCase())
    );
    setFiltered(results);
    setActivePage("hotels");
  }

  function goToPage(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function confirmBooking() {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out must be after check-in.");
      return;
    }

    alert("Booking request submitted!");
    setSelectedHotel(null);
  }

  function openAuth(mode) {
    setAuthMode(mode);
    setAuthError("");
    setAuthForm({ name: "", email: "", password: "" });
    setAuthOpen(true);
  }

  function closeAuth() {
    setAuthOpen(false);
    setAuthError("");
  }

  function updateAuthForm(event) {
    const { name, value } = event.target;
    setAuthForm(previous => ({ ...previous, [name]: value }));
  }

  async function submitAuth(event) {
    event.preventDefault();
    setAuthError("");
    setIsSubmitting(true);

    const email = authForm.email.trim().toLowerCase();
    const name = authForm.name.trim();

    try {
      if (!email || !authForm.password) {
        throw new Error("Email and password are required.");
      }

      if (authMode === "signup" && (!name || authForm.password.length < 8)) {
        throw new Error("Enter your name and use a password with at least 8 characters.");
      }

      const endpoint = authMode === "signup" ? "/auth/register" : "/auth/login";
      const payload = authMode === "signup"
        ? { name, email, password: authForm.password }
        : { email, password: authForm.password };
      const data = await apiRequest(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, data.token);
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(data.user));
      setCurrentUser(data.user);

      closeAuth();
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Unable to access account data.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function signOut() {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    setCurrentUser(null);
  }

  function renderHotelGrid(hotelsToShow) {
    return (
      <div className="hotel-grid">
        {hotelsToShow.length > 0 ? hotelsToShow.map(hotel => (
          <article className="hotel-card" key={hotel.id}>
            <img src={hotel.image} alt={hotel.name} />
            <div className="hotel-info">
              <div className="hotel-type">{hotel.type}</div>
              <h3>{hotel.name}</h3>
              <p>📍 {hotel.location}</p>
              <div className="hotel-bottom">
                <div>
                  <strong>₹{hotel.price.toLocaleString("en-IN")}</strong>
                  <small> / night</small>
                </div>
                <span>⭐ {hotel.rating}</span>
              </div>
              <button className="book-btn"
                onClick={() => setSelectedHotel(hotel)}>
                View & Book
              </button>
            </div>
          </article>
        )) : (
          <p className="no-results">No hotels found. Try another destination.</p>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Stay<span>Ease.</span></h2>
        <div className="navlinks">
          {["home", "hotels", "about", "contact"].map(page => (
            <button key={page}
              className={`nav-link ${activePage === page ? "active" : ""}`}
              onClick={() => goToPage(page)}>
              {page === "about" ? "About Us" : page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
          {currentUser ? (
            <button className="user-button" onClick={signOut}>
              Sign Out ({currentUser.name})
            </button>
          ) : (
            <button onClick={() => openAuth("signin")}>Sign In</button>
          )}
        </div>
      </nav>

      {activePage === "home" && (
        <>
          <header className="hero">
            <div className="hero-content">
              <p className="tag">YOUR JOURNEY STARTS HERE</p>
              <h1>Find Your Perfect<br />Place to Stay.</h1>
              <p>Discover beautiful hotels, amazing destinations and comfortable stays.</p>
            </div>

            <div className="search-box">
              <div>
                <label htmlFor="destination">DESTINATION</label>
                <input id="destination"
                  placeholder="Where are you going?"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="check-in">CHECK IN</label>
                <input id="check-in" type="date" value={checkIn}
                  onChange={e => setCheckIn(e.target.value)} />
              </div>
              <div>
                <label htmlFor="check-out">CHECK OUT</label>
                <input id="check-out" type="date" value={checkOut}
                  onChange={e => setCheckOut(e.target.value)} />
              </div>
              <div>
                <label htmlFor="guests">GUESTS</label>
                <input id="guests" type="number" min="1" max="10"
                  value={guests}
                  onChange={e => setGuests(Number(e.target.value))} />
              </div>
              <button onClick={searchHotels}>Search Hotels</button>
            </div>
          </header>

          <section className="features">
            <div>🏨 <span>Quality Hotels</span></div>
            <div>🔒 <span>Secure Booking</span></div>
            <div>💰 <span>Best Prices</span></div>
            <div>🎧 <span>24/7 Support</span></div>
          </section>

          <main>
            <div className="section-heading">
              <div>
                <p className="tag">EXPLORE YOUR OPTIONS</p>
                <h2>Popular Hotels</h2>
                <p>Find the perfect accommodation for your next trip.</p>
              </div>
              <button className="outline-btn"
                onClick={() => goToPage("hotels")}>View All Hotels</button>
            </div>
            {renderHotelGrid(hotels.slice(0, 4))}
          </main>
        </>
      )}

      {activePage === "hotels" && (
        <main className="page-main">
          <div className="section-heading">
            <div>
              <p className="tag">EXPLORE YOUR OPTIONS</p>
              <h2>All Hotels</h2>
              <p>Browse all {hotels.length} stays or search by destination.</p>
            </div>
            <button className="outline-btn" onClick={() => {
              setDestination("");
              setFiltered(hotels);
            }}>View All</button>
          </div>
          {renderHotelGrid(filtered)}
        </main>
      )}

      {activePage === "about" && (
        <main className="page-main content-page">
          <p className="tag">ABOUT STAYEASE</p>
          <h1>Travel More. Worry Less.</h1>
          <p>StayEase makes finding and booking your next stay simple and convenient.</p>
          <div className="about-cards">
            <article><h2>Curated stays</h2><p>Explore hotels selected for comfort, location and value.</p></article>
            <article><h2>Simple search</h2><p>Search destinations and compare prices in one place.</p></article>
            <article><h2>Helpful support</h2><p>Our travel support team is available whenever you need assistance.</p></article>
          </div>
        </main>
      )}

      {activePage === "contact" && (
        <main className="page-main content-page contact-page">
          <p className="tag">CONTACT US</p>
          <h1>How Can We Help?</h1>
          <p>Reach our StayEase support team for booking questions and travel assistance.</p>
          <div className="contact-details">
            <article><h2>Email</h2><p>support@stayease.example</p></article>
            <article><h2>Phone</h2><p>+91 98765 43210</p></article>
            <article><h2>Hours</h2><p>Monday–Sunday, 8:00 AM–10:00 PM</p></article>
          </div>
        </main>
      )}

      <footer>
        <h2>Stay<span>Ease.</span></h2>
        <p>Your comfort is our priority.</p>
        <p>© 2026 StayEase. All rights reserved.</p>
      </footer>

      {selectedHotel && (
        <div className="modal-bg">
          <div className="modal">
            <button className="close"
              onClick={() => setSelectedHotel(null)}>✕</button>
            <h2>{selectedHotel.name}</h2>
            <p>{selectedHotel.location}</p>
            <h3>₹{selectedHotel.price.toLocaleString("en-IN")} / night</h3>
            <label>Check-in date</label>
            <input type="date" value={checkIn}
              onChange={e => setCheckIn(e.target.value)} />
            <label>Check-out date</label>
            <input type="date" value={checkOut}
              onChange={e => setCheckOut(e.target.value)} />
            <label>Number of guests</label>
            <input type="number" min="1" value={guests}
              onChange={e => setGuests(Number(e.target.value))} />
            <button className="book-btn" onClick={confirmBooking}>
              Confirm Booking
            </button>
            <button className="outline-btn"
              onClick={() => setSelectedHotel(null)}>Cancel</button>
          </div>
        </div>
      )}

      {authOpen && (
        <div className="modal-bg">
          <form className="modal auth-modal" onSubmit={submitAuth}>
            <button className="close" type="button" aria-label="Close"
              onClick={closeAuth}>✕</button>
            <h2>{authMode === "signin" ? "Welcome Back" : "Create Your Account"}</h2>
            <p className="auth-note">
              {authMode === "signin"
                ? "Sign in to continue with StayEase."
                : "Your account is saved securely in the StayEase database."}
            </p>

            <div className="auth-tabs">
              <button type="button"
                className={authMode === "signin" ? "auth-tab active" : "auth-tab"}
                onClick={() => {
                  setAuthMode("signin");
                  setAuthError("");
                }}>Sign In</button>
              <button type="button"
                className={authMode === "signup" ? "auth-tab active" : "auth-tab"}
                onClick={() => {
                  setAuthMode("signup");
                  setAuthError("");
                }}>Sign Up</button>
            </div>

            {authMode === "signup" && (
              <>
                <label htmlFor="auth-name">Full name</label>
                <input id="auth-name" name="name" type="text"
                  value={authForm.name} onChange={updateAuthForm}
                  autoComplete="name" required />
              </>
            )}

            <label htmlFor="auth-email">Email address</label>
            <input id="auth-email" name="email" type="email"
              value={authForm.email} onChange={updateAuthForm}
              autoComplete="email" required />

            <label htmlFor="auth-password">Password</label>
            <input id="auth-password" name="password" type="password"
              value={authForm.password} onChange={updateAuthForm}
              autoComplete={authMode === "signin" ? "current-password" : "new-password"}
              minLength={authMode === "signup" ? 8 : undefined}
              required />

            {authError && <p className="auth-error" role="alert">{authError}</p>}

            <button className="book-btn" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Please wait..."
                : authMode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
