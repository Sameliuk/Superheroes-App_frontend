import HeroCard from "./HeroCard"
import CreateHeroCard from "./CreateHeroCard"

function HeroGrid({ heroes, showCreate, onCreateClick }) {
    return (
        <div className="hero-grid">
            {showCreate && <CreateHeroCard onClick={onCreateClick} />}
            {heroes.map((hero) => (
                <HeroCard key={hero.id} hero={hero} />
            ))}
        </div>
    )
}

export default HeroGrid
