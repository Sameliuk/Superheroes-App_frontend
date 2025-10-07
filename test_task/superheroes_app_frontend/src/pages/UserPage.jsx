import SuperheroForm from "../components/SuperheroForm"
import SuperheroCard from "../components/SuperheroCard"
import { useUserSuperheroes } from "../hooks/useUserSuperheroes"
import "../styles/UserPage.css"

function UserPage() {
    const {
        mySuperheroes,
        favoriteSuperheroes,
        showCreateForm,
        setShowCreateForm,
        loading,
        loggedIn,
        handleCreateSuperhero,
    } = useUserSuperheroes()

    if (!loggedIn) return <p>Please log in to view your superheroes.</p>
    if (loading) return <p>Loading...</p>

    return (
        <div className="user-page">
            <h1>My Profile</h1>

            <section className="my-heroes">
                <h2>My Superheroes</h2>
                <div className="hero-grid">
                    <div
                        className="superhero-card create-card"
                        onClick={() => setShowCreateForm(true)}
                    >
                        <p>+ Створити супергероя</p>
                    </div>

                    {mySuperheroes.map((superhero) => (
                        <SuperheroCard
                            key={superhero.id}
                            superhero={superhero}
                            isFavorite={favoriteSuperheroes.some(
                                (fav) => fav.id === superhero.id
                            )}
                        />
                    ))}
                </div>

                {showCreateForm && (
                    <div className="create-form-overlay">
                        <SuperheroForm
                            onSubmit={handleCreateSuperhero}
                            onClose={() => setShowCreateForm(false)}
                        />
                    </div>
                )}
            </section>

            <section className="favorite-heroes">
                <h2>Favorite Superheroes</h2>
                <div className="hero-grid">
                    {favoriteSuperheroes.map((superhero) => (
                        <SuperheroCard
                            key={superhero.id}
                            superhero={superhero}
                            isFavorite={true}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default UserPage
