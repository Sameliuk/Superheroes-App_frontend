import { useState, useEffect } from "react"
import SuperheroForm from "../components/SuperheroForm"
import SuperheroCard from "../components/SuperheroCard"
import {
    getUserSuperheroes,
    getUserFavorites,
    createSuperhero,
} from "../services/api"
import "../styles/UserPage.css"

function UserPage() {
    const [mySuperheroes, setMySuperheroes] = useState([])
    const [favoriteSuperheroes, setFavoriteSuperheroes] = useState([])
    const [showCreateForm, setShowCreateForm] = useState(false)

    const token = localStorage.getItem("token")
    const isLoggedIn = !!token

    useEffect(() => {
        const fetchData = async () => {
            if (!isLoggedIn) return

            try {
                const myHeroesData = await getUserSuperheroes(token)
                setMySuperheroes(myHeroesData.data || myHeroesData)

                const favoritesData = await getUserFavorites(token)
                setFavoriteSuperheroes(favoritesData.favorites || [])
            } catch (error) {
                console.error("Error fetching superheroes:", error)
            }
        }

        fetchData()
    }, [isLoggedIn, token])

    const handleCreateSuperhero = async (newSuperhero) => {
        try {
            const createdSuperhero = await createSuperhero(newSuperhero, token)
            setMySuperheroes((prev) => [...prev, createdSuperhero])
            setShowCreateForm(false)
        } catch (error) {
            console.error("Error creating superhero:", error)
        }
    }

    if (!isLoggedIn) return <p>Please log in to view your superheroes.</p>

    return (
        <div className="user-page">
            <h1>My Profile</h1>

            {/* Мої супергерої */}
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

            {/* Улюблені супергерої */}
            <section className="favorite-heroes">
                <h2>Favorite Superheroes</h2>
                <div className="hero-grid">
                    {favoriteSuperheroes.map((superhero) => (
                        <SuperheroCard
                            key={superhero.id}
                            superhero={superhero}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default UserPage
