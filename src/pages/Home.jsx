import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';

function formatPrice(value) {
  return `${value} €`;
}

function HomePage({ cars, reservations = [] }) {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesKeyword =
        car.name.toLowerCase().includes(keyword.toLowerCase()) ||
        car.description.toLowerCase().includes(keyword.toLowerCase());
      const matchesLocation = !location || car.location === location;
      const matchesCategory = !category || car.category === category;
      return matchesKeyword && matchesLocation && matchesCategory;
    });
  }, [cars, keyword, location, category]);

  const recentReservations = reservations.slice(0, 3);

  return (
    <div>
      <section className="page-intro">
        <div className="overview-card">
          <span className="eyebrow">Tableau de bord</span>
          <h1>Choisissez la voiture parfaite pour votre prochain voyage.</h1>
          <p>Explorez des véhicules sélectionnés, comparez les tarifs et réservez en quelques clics.</p>
        </div>
      </section>

      {recentReservations.length > 0 && (
        <section className="reservation-panel">
          <div className="reservation-header">
            <span className="eyebrow">Réservations récentes</span>
            <p>Retrouvez vos dernières réservations passées avec leurs dates et montants.</p>
          </div>
          <div className="history-grid">
            {recentReservations.map((reservation) => (
              <article className="reservation-card" key={reservation.id}>
                <h3>{reservation.carName}</h3>
                <p className="reservation-dates">{reservation.startDate} → {reservation.endDate}</p>
                <div className="history-meta">
                  <span>{reservation.days} jour(s)</span>
                  <span>{formatPrice(reservation.totalPrice)}</span>
                </div>
                <p className="history-note">Réf. {reservation.id}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="search-panel">
        <div className="search-field">
          <label htmlFor="search-keyword">Recherche</label>
          <input
            id="search-keyword"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Renault, SUV, Paris..."
          />
        </div>
        <div className="search-field">
          <label htmlFor="location">Ville</label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Toutes les villes</option>
            <option value="Paris">Paris</option>
            <option value="Lyon">Lyon</option>
            <option value="Marseille">Marseille</option>
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="category">Catégorie</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            <option value="Citadine">Citadine</option>
            <option value="SUV">SUV</option>
            <option value="Berline">Berline</option>
          </select>
        </div>
      </section>

      <section className="car-grid">
        {filteredCars.map((car) => (
          <article className="car-card" key={car.id}>
            <div className="car-content">
              <div className="car-header">
                <div>
                  <h3>{car.name}</h3>
                  <p className="car-subtitle">{car.category} · {car.location}</p>
                </div>
                <strong className="price-tag">{formatPrice(car.pricePerDay)}/j</strong>
              </div>
              <p className="car-description">{car.description}</p>
              <div className="car-meta">
                {car.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>
              <Link to={`/cars/${car.id}`} className="primary-btn">
                Voir les détails
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
