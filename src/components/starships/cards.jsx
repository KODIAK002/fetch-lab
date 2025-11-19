const StarshipCard = ({ ship }) => (
    <div className="starships-card">
        <h3>{ship.name}</h3>
        <p><strong>Model: </strong> {ship.model}</p>
        <p><strong>Manufacturer: </strong> {ship.manufacturer}</p>
        <p><strong>Class: </strong> {ship.starship_class}</p>
    </div>
);

export default StarshipCard;
