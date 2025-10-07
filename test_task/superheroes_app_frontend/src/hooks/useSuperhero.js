import { useEffect, useState } from "react"
import {
    getSingleSuperhero,
    updateSuperhero,
    deleteSuperhero,
    addToFavorites,
    removeFromFavorites,
    getUserFavorites,
} from "../services/api"

import { parseJwt } from "../services/auth"

export function useSuperhero(id, navigate) {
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

                if (isLoggedIn) {
                    const favoritesResponse = await getUserFavorites()
                    const favorites = favoritesResponse.favorites || []
                    setIsFavorite(favorites.some((fav) => fav.id === data.id))
                }
            } catch (err) {
                setError("Failed to load superhero.")
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        loadHero()
    }, [id, isLoggedIn])

    const handleToggleFavorite = async () => {
        if (!isLoggedIn || !superhero) return
        const newFavoriteState = !isFavorite
        setIsFavorite(newFavoriteState)
        try {
            if (newFavoriteState) {
                await addToFavorites(superhero.id)
            } else {
                await removeFromFavorites(superhero.id)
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

    return {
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
    }
}
