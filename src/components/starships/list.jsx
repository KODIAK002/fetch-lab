import StarshipCard from "./cards";

const StarshipList = ({ starships }) => {
    if (!starships || starships.length === 0) {
        return <p>Nothing found.</p>;
    }

    return (
        <div className="starships-list">
            {starships.map((ship) => (
                <StarshipCard key={ship.name} ship={ship} />
            ))}
        </div>
    );
};

export default StarshipList;
