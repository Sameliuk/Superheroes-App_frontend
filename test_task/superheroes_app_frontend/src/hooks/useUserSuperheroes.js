// src/hooks/useUserSuperheroes.js
import { useState, useEffect } from "react"
import {
    getUserSuperheroes,
    getUserFavorites,
    createSuperhero,
} from "../services/api"
import { getToken, isLoggedIn } from "../services/auth"

export function useUserSuperheroes() {
    const [mySuperheroes, setMySuperheroes] = useState([])
    const [favoriteSuperheroes, setFavoriteSuperheroes] = useState([])
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [loading, setLoading] = useState(true)

    const token = getToken()
    const loggedIn = isLoggedIn()

    // завантаження даних
    useEffect(() => {
        const fetchData = async () => {
            if (!loggedIn) return
            setLoading(true)

            try {
                const myHeroesData = await getUserSuperheroes(token)
                setMySuperheroes(myHeroesData.data || myHeroesData)

                const favoritesData = await getUserFavorites(token)
                setFavoriteSuperheroes(
                    favoritesData.favorites || favoritesData || []
                )
            } catch (error) {
                console.error("Error fetching superheroes:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [loggedIn, token])

    // створення нового героя
    const handleCreateSuperhero = async (newSuperhero) => {
        try {
            const createdSuperhero = await createSuperhero(newSuperhero, token)
            setMySuperheroes((prev) => [...prev, createdSuperhero])
            setShowCreateForm(false)
        } catch (error) {
            console.error("Error creating superhero:", error)
        }
    }

    return {
        mySuperheroes,
        favoriteSuperheroes,
        showCreateForm,
        setShowCreateForm,
        loading,
        loggedIn,
        handleCreateSuperhero,
    }
}
