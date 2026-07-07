import { Link } from 'react-router-dom';

function formatPrice(value) {
  return `${value} €`;
}

function HistoryPage({ reservations }) {
  return (
    <div>
      <section className="page-intro">
        <div className="overview-card">
          <span className="eyebrow">Historique</span>
          <h1>Vos réservations récentes</h1>
          <p>Consultez les demandes envoyées et suivez l’état de vos réservations.</p>
        </div>
      </section>

      {reservations.length === 0 ? (
        <div className="details-empty">
          <h2>Aucune réservation</h2>
          <p>Vous n’avez pas encore réservé de voiture. Commencez par sélectionner un véhicule.</p>
          <Link to="/home" className="ghost-btn">
            Retour à l’accueil
          </Link>
        </div>
      ) : (
        <section className="history-grid">
          {reservations.map((reservation) => (
            <article className="history-card" key={reservation.id}>
              <span className="eyebrow">{reservation.carName}</span>
              <h2>{reservation.clientEmail}</h2>
              <p>{reservation.startDate} → {reservation.endDate}</p>
              <div className="history-meta">
                <span>{reservation.days} jour(s)</span>
                <span>{formatPrice(reservation.totalPrice)}</span>
              </div>
              <p className="history-note">Réf. {reservation.id}</p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default HistoryPage;
