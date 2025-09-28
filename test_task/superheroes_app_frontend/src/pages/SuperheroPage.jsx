import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import {
    getSingleSuperhero,
    updateSuperhero,
    deleteSuperhero,
    addToFavorites,
    removeFromFavorites,
    getUserFavorites,
} from "../services/api"
import EditSuperheroForm from "../components/SuperheroForm"
import "../styles/SuperheroPage.css"

function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split(".")[1]))
    } catch (e) {
        console.error("JWT parse error:", e)
        return null
    }
}

function SuperheroPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [superhero, setSuperhero] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isEditing, setIsEditing] = useState(false)
    const [index, setIndex] = useState(0)
    const [isFavorite, setIsFavorite] = useState(false)

    const token = localStorage.getItem("token")
    const decoded = token ? parseJwt(token) : null
    const userId = decoded?.id
    const isLoggedIn = !!userId
    const isOwner = superhero?.user_id === userId

    useEffect(() => {
        const loadHero = async () => {
            try {
                const data = await getSingleSuperhero(id)
                setSuperhero(data)

                if (userId) {
                    const favoritesResponse = await getUserFavorites(userId)
                    const favorites = favoritesResponse.favorites || []

                    // Перевірка через вкладений об’єкт favorites
                    const isFav = favorites.some(
                        (fav) => fav.favorites?.superhero_id === data.id
                    )
                    setIsFavorite(isFav)
                }
            } catch (err) {
                setError("Failed to load superhero.")
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        loadHero()
    }, [id, userId])

    const handleToggleFavorite = async () => {
        if (!isLoggedIn || !superhero) return

        const newFavoriteState = !isFavorite
        setIsFavorite(newFavoriteState) // миттєво змінюємо стан

        try {
            if (newFavoriteState) {
                await addToFavorites(userId, superhero.id)
            } else {
                await removeFromFavorites(userId, superhero.id)
            }
        } catch (err) {
            console.error("Error toggling favorite:", err)
            setIsFavorite(!newFavoriteState)
        }
    }

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this hero?"))
            return

        try {
            await deleteSuperhero(superhero.id, token)
            navigate("/")
        } catch (err) {
            console.error(err)
        }
    }

    const handleSave = async (updatedHero) => {
        try {
            const data = await updateSuperhero(superhero.id, updatedHero, token)
            setSuperhero(data)
            setIsEditing(false)
        } catch (err) {
            console.error(err)
        }
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <div className="superhero-page">
            {superhero.images?.length > 0 && (
                <div className="slider-container">
                    <button
                        className="slider-btn prev"
                        onClick={() =>
                            setIndex((i) =>
                                i === 0 ? superhero.images.length - 1 : i - 1
                            )
                        }
                    >
                        ◀
                    </button>
                    <div className="slider-track-wrapper">
                        <div
                            className="slider-track"
                            style={{
                                transform: `translateX(-${index * 100}%)`,
                            }}
                        >
                            {superhero.images.map((img) => (
                                <img
                                    key={img.id}
                                    src={img.url}
                                    alt={superhero.nickname}
                                />
                            ))}
                        </div>
                    </div>
                    <button
                        className="slider-btn next"
                        onClick={() =>
                            setIndex((i) =>
                                i === superhero.images.length - 1 ? 0 : i + 1
                            )
                        }
                    >
                        ▶
                    </button>
                </div>
            )}

            <h2>{superhero.nickname}</h2>
            <h3>{superhero.real_name}</h3>
            <p className="superhero-field">
                <strong>Origin:</strong> {superhero.origin_description}
            </p>
            <p className="superhero-field">
                <strong>Superpowers:</strong> {superhero.superpowers}
            </p>
            <p className="superhero-quote">
                <strong>Catch Phrase:</strong> <em>{superhero.catch_phrase}</em>
            </p>

            {isLoggedIn && (
                <button
                    className={`favorite-btn ${isFavorite ? "active" : ""}`}
                    onClick={handleToggleFavorite}
                >
                    {isFavorite ? "❤️ Favorite" : "🤍 Add to favorite"}
                </button>
            )}

            {isOwner && (
                <div className="actions">
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            )}

            {isEditing && (
                <EditSuperheroForm
                    superhero={superhero}
                    onClose={() => setIsEditing(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    )
}

export default SuperheroPage
