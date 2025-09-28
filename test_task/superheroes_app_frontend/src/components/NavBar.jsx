import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import "../styles/NavBar.css"

function Header() {
    const [isAuth, setIsAuth] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("token")
        setIsAuth(!!token)
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        setIsAuth(false)
        navigate("/signIn")
    }

    return (
        <header className="app-header">
            <div className="header-container">
                <div className="site-title">
                    <Link to="/">Superhero App</Link>
                </div>
                <nav className="header-nav">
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
