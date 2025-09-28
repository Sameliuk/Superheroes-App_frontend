import SuperheroCard from "../components/SuperheroCard"
import { useState, useEffect } from "react"
import { getAllSuperheroes, searchSuperheroes } from "../services/api"
import "../styles/Home.css"

function Home() {
    const [superheroes, setSuperheroes] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [search, setSearch] = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [selectedHero, setSelectedHero] = useState(null)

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

        // Завантажуємо тільки якщо не йде пошук
        if (!search) loadSuperheroes()
    }, [page, search])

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
            setSearchResults(response.data) // відповідь fetch — містить .data
        } catch (err) {
            console.error(err)
            setSearchResults([])
        }
    }

    const handleSelect = (e) => {
        const heroId = e.target.value
        const hero = searchResults.find((h) => h.id === Number(heroId))
        setSelectedHero(hero || null)
        setSearch("")
        setSearchResults([])
    }

    return (
        <div className="home">
            {error && <div className="error-message">{error}</div>}

            {/* Поле для пошуку */}
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Пошук супергероїв..."
                    value={search}
                    onChange={handleSearch}
                />
                {searchResults.length > 0 && (
                    <select size="5" onChange={handleSelect}>
                        {searchResults.map((hero) => (
                            <option key={hero.id} value={hero.id}>
                                {hero.nickname}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {/* Відображення вибраного героя */}
            {selectedHero && (
                <div className="selected-hero">
                    <SuperheroCard superhero={selectedHero} />
                </div>
            )}

            {/* Відображення списку з пагінацією */}
            {!selectedHero && (
                <>
                    {loading ? (
                        <div className="loading">Loading...</div>
                    ) : (
                        <>
                            <div className="superheroes-grid">
                                {superheroes.map((superhero) => (
                                    <SuperheroCard
                                        superhero={superhero}
                                        key={superhero.id}
                                    />
                                ))}
                            </div>

                            {!search && (
                                <div className="pagination">
                                    <button
                                        onClick={() =>
                                            setPage((p) => Math.max(p - 1, 1))
                                        }
                                        disabled={page === 1}
                                    >
                                        Prev
                                    </button>
                                    <span>
                                        {page} / {totalPages}
                                    </span>
                                    <button
                                        onClick={() =>
                                            setPage((p) =>
                                                Math.min(p + 1, totalPages)
                                            )
                                        }
                                        disabled={page === totalPages}
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    )
}

export default Home
