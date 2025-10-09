import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import "../styles/NavBar.css"

function Header() {
    const [isAuth, setIsAuth] = useState(false)
    const [theme, setTheme] = useState("dark")
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("token")
        setIsAuth(!!token)
    }, [])

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "dark"
        setTheme(savedTheme)
        document.documentElement.setAttribute("data-theme", savedTheme)
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        setIsAuth(false)
        navigate("/signIn")
    }

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark"
        setTheme(newTheme)
        document.documentElement.setAttribute("data-theme", newTheme)
        localStorage.setItem("theme", newTheme)
    }

    return (
        <header className="app-header">
            <div className="header-container">
                <div className="site-title">
                    <Link to="/">Superhero App</Link>
                </div>
                <nav className="header-nav">
                    <button onClick={toggleTheme} className="theme-btn">
                        {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
                    </button>
                    {isAuth ? (
                        <>
                            <Link to="/profile" className="nav-link">
                                My Profile
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="logout-btn"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/signIn" className="nav-link">
                            Sign In
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Header
