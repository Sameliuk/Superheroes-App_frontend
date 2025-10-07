// src/hooks/useSuperheroes.js
import { useState, useEffect } from "react"
import { getAllSuperheroes, searchSuperheroes } from "../services/api"

export function useSuperheroes() {
    const [superheroes, setSuperheroes] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [search, setSearch] = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [selectedHero, setSelectedHero] = useState(null)

    // завантаження героїв
    useEffect(() => {
        const loadSuperheroes = async () => {
            setLoading(true)
            try {
                const response = await getAllSuperheroes(page)
                setSuperheroes(response.data)
                setTotalPages(response.totalPages)
            } catch (err) {
                console.error(err)
                setError("Failed to load superheroes...")
            } finally {
                setLoading(false)
            }
        }

        if (!search) loadSuperheroes()
    }, [page, search])

    // пошук
    const handleSearch = async (e) => {
        const value = e.target.value
        setSearch(value)
        setSelectedHero(null)

        if (value.length < 2) {
            setSearchResults([])
            return
        }

        try {
            const response = await searchSuperheroes(value)
            setSearchResults(response.data)
        } catch (err) {
            console.error(err)
            setSearchResults([])
        }
    }

    // вибір героя з результатів пошуку
    const handleSelect = (e) => {
        const heroId = e.target.value
        const hero = searchResults.find((h) => h.id === Number(heroId))
        setSelectedHero(hero || null)
        setSearch("")
        setSearchResults([])
    }

    return {
        superheroes,
        error,
        loading,
        page,
        setPage,
        totalPages,
        search,
        setSearch,
        searchResults,
        selectedHero,
        handleSearch,
        handleSelect,
    }
}
