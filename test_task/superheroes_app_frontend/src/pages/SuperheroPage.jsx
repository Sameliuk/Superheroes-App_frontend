import { useParams, useNavigate } from "react-router-dom"
import { useSuperhero } from "../hooks/useSuperhero"
import EditSuperheroForm from "../components/SuperheroForm"
import "../styles/SuperheroPage.css"

function SuperheroPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        superhero,
        loading,
        error,
        isEditing,
        setIsEditing,
        index,
        setIndex,
        isFavorite,
        handleToggleFavorite,
        handleDelete,
        handleSave,
        isLoggedIn,
        isOwner,
    } = useSuperhero(id, navigate)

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
            <p>
                <strong>Origin:</strong> {superhero.origin_description}
            </p>
            <p>
                <strong>Superpowers:</strong> {superhero.superpowers}
            </p>
            <p>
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
                <div className="modal">
                    <div className="modal-content">
                        <EditSuperheroForm
                            superhero={superhero}
                            onClose={() => setIsEditing(false)}
                            onSubmit={handleSave}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default SuperheroPage
