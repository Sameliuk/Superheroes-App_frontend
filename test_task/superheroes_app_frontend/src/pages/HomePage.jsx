import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import SuperheroCard from "../components/SuperheroCard"
import { useSuperheroes } from "../hooks/useSuperheroes"
import "../styles/Home.css"

function Home() {
    const {
        superheroes,
        error,
        loading,
        page,
        setPage,
        totalPages,
        search,
        searchResults,
        handleSearch,
    } = useSuperheroes()

    const navigate = useNavigate()

    const handleSelect = (e) => {
        const heroId = e.target.value
        if (heroId) navigate(`/superheroes/${heroId}`)
    }

    useEffect(() => {
        const cards = document.querySelectorAll(".superhero-card")

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.2 }
        )

        cards.forEach((card) => observer.observe(card))
        return () => observer.disconnect()
    }, [superheroes])

    return (
        <div className="home">
            {error && <div className="error-message">{error}</div>}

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

            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                <>
                    <div className="superheroes-grid">
                        {superheroes.map((superhero) => (
                            <SuperheroCard
                                key={superhero.id}
                                superhero={superhero}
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
                                    setPage((p) => Math.min(p + 1, totalPages))
                                }
                                disabled={page === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default Home
