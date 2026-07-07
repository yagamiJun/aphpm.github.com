import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import HomePage from './pages/Home.jsx';
import LoginPage from './pages/Login.jsx';
import CarDetailsPage from './pages/CarDetails.jsx';
import HistoryPage from './pages/History.jsx';
import { cars } from './data/cars.js';

function App() {
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    document.body.classList.toggle('theme-dark', isDarkMode);
  }, [isDarkMode]);

  const handleLogin = (email) => {
    setUser({ email });
  };

  const handleLogout = () => {
    setUser(null);
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  const handleAddReservation = (booking) => {
    setReservations((current) => [booking, ...current]);
  };

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="container header-inner">
            <div className="brand-row">
              <Link to="/" className="brand" onClick={closeMenu}>
                AutoLuxe
              </Link>
              <button
                type="button"
                className={`burger-btn ${menuOpen ? 'open' : ''}`}
                aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                onClick={() => setMenuOpen((value) => !value)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>

            <nav className={`app-nav ${menuOpen ? 'open' : ''}`}>
              <Link to="/home" onClick={closeMenu}>
                Accueil
              </Link>
              <button
                type="button"
                className="theme-toggle"
                onClick={() => {
                  setIsDarkMode((value) => !value);
                  setMenuOpen(false);
                }}
              >
                {isDarkMode ? 'Mode clair' : 'Mode sombre'}
              </button>
              {user ? (
                <>
                  <Link to="/history" onClick={closeMenu}>
                    Historique
                  </Link>
                  <span className="user-badge">Bonjour, {user.email}</span>
                  <button type="button" className="ghost-btn" onClick={handleLogout}>
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link to="/login" className="ghost-btn" onClick={closeMenu}>
                  Connexion
                </Link>
              )}
            </nav>
          </div>
        </header>

        <main className="app-content">
          <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route
              path="/"
              element={<Navigate to={user ? '/home' : '/login'} replace />}
            />
            <Route
              path="/home"
              element={user ? <HomePage cars={cars} reservations={reservations} /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/cars/:carId"
              element={user ? <CarDetailsPage cars={cars} user={user} onReserve={handleAddReservation} /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/history"
              element={user ? <HistoryPage reservations={reservations} /> : <Navigate to="/login" replace />}
            />
            <Route
              path="*"
              element={<Navigate to={user ? '/home' : '/login'} replace />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
