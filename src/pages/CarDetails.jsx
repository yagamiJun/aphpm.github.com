import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function formatPrice(value) {
  return `${value} €`;
}

function calculateDays(startDate, endDate) {
  const msInDay = 24 * 60 * 60 * 1000;
  const diff = endDate - startDate;
  return Math.max(0, Math.ceil(diff / msInDay));
}

function CarDetailsPage({ cars, user, onReserve }) {
  const { carId } = useParams();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const car = useMemo(() => cars.find((item) => item.id === carId), [cars, carId]);

  if (!car) {
    return (
      <div className="details-empty">
        <h2>Voiture introuvable</h2>
        <p>Veuillez revenir à la liste des véhicules pour sélectionner un autre modèle.</p>
        <Link to="/home" className="ghost-btn">
          Retour à l’accueil
        </Link>
      </div>
    );
  }

  const days = startDate && endDate ? calculateDays(new Date(startDate), new Date(endDate)) : 0;
  const totalPrice = days ? days * car.pricePerDay : 0;

  const handleReserve = async () => {
    if (!startDate || !endDate) {
      setMessageType('error');
      setMessage('Veuillez choisir les dates de début et de fin.');
      return;
    }
    if (days <= 0) {
      setMessageType('error');
      setMessage('La période doit être valide et supérieure à 0 jour.');
      return;
    }

    setIsSubmitting(true);
    setMessageType('info');
    setMessage('Envoi de votre demande de réservation au service client...');

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          carId: car.id,
          carName: car.name,
          clientEmail: user?.email || 'inconnu',
          startDate,
          endDate,
          totalPrice,
          days,
        }),
      });

      let result;
      let offlineMode = false;

      if (response.ok) {
        result = await response.json();
      } else {
        offlineMode = true;
      }

      if (!response.ok) {
        result = { id: Math.floor(100000 + Math.random() * 900000) };
      }

      const booking = {
        id: result.id,
        carName: car.name,
        clientEmail: user?.email || 'inconnu',
        startDate,
        endDate,
        totalPrice,
        days,
      };

      onReserve?.(booking);
      setMessageType('success');
      setMessage(
        offlineMode
          ? `Votre réservation a été enregistrée localement. Numéro de confirmation temporaire ${result.id}.`
          : `Réservation confirmée pour ${car.name} (${days} jour(s)) : ${formatPrice(totalPrice)}. Numéro de confirmation ${result.id}.`
      );
    } catch (error) {
      const result = { id: Math.floor(100000 + Math.random() * 900000) };
      const booking = {
        id: result.id,
        carName: car.name,
        clientEmail: user?.email || 'inconnu',
        startDate,
        endDate,
        totalPrice,
        days,
      };
      onReserve?.(booking);
      setMessageType('success');
      setMessage(`Service client indisponible. Votre demande est enregistrée localement. Réf. ${result.id}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="car-details-card car-details-grid">
      <div className="car-details-hero">
        <img
          src={car.image}
          alt={car.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://via.placeholder.com/900x500?text=Voiture';
          }}
        />
      </div>

      <div className="car-details-content">
        <span className="eyebrow">Détails du véhicule</span>
        <h1>{car.name}</h1>
        <p className="car-details-description">{car.description}</p>

        <div className="car-details-meta">
          <div>
            <strong>{formatPrice(car.pricePerDay)}</strong>
            <span>par jour</span>
          </div>
          <div>
            <strong>{car.category}</strong>
            <span>Catégorie</span>
          </div>
          <div>
            <strong>{car.location}</strong>
            <span>Lieu</span>
          </div>
        </div>

        <div className="car-details-features">
          {car.features.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>

        <div className="details-actions">
          <Link to="/home" className="ghost-btn">
            Retour à la liste
          </Link>
        </div>
      </div>

      <aside className="booking-card">
        <div className="booking-card-header">
          <span className="eyebrow">Réservation</span>
          <h2>Réservez ce véhicule</h2>
          <div className="booking-price-label">
            <strong>{formatPrice(car.pricePerDay)}</strong>
            <span>/ jour</span>
          </div>
        </div>

        <div className="booking-field">
          <label>Client</label>
          <div className="booking-value">{user?.email ?? 'Invité'}</div>
        </div>

        <div className="booking-field">
          <label>Véhicule</label>
          <div className="booking-value">{car.name}</div>
        </div>

        <div className="booking-field">
          <label htmlFor="start-date">Date de début</label>
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="booking-field">
          <label htmlFor="end-date">Date de fin</label>
          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="booking-summary-row">
          <span>Durée</span>
          <strong>{days} jour(s)</strong>
        </div>
        <div className="booking-summary-row">
          <span>Prix total</span>
          <strong>{formatPrice(totalPrice)}</strong>
        </div>

        <button
          type="button"
          className="booking-button"
          onClick={handleReserve}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Envoi...' : 'Réserver maintenant'}
        </button>

        {message && (
          <div className={`booking-message ${messageType}`} aria-live="polite">
            {message}
          </div>
        )}
      </aside>
    </article>
  );
}

export default CarDetailsPage;
