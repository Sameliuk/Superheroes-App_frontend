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
        selectedHero,
        handleSearch,
        handleSelect,
    } = useSuperheroes()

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

            {selectedHero && (
                <div className="selected-hero">
                    <SuperheroCard superhero={selectedHero} />
                </div>
            )}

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
