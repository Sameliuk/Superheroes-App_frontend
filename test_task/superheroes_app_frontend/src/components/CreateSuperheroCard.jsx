function CreateHeroCard({ onClick }) {
    return (
        <div className="hero-card create-card" onClick={onClick}>
            <p>+ Create a superhero</p>
        </div>
    )
}

export default CreateHeroCard
