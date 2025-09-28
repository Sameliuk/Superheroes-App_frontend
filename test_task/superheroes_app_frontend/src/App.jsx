// App.jsx
import "./styles/App.css"
import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar"
import Home from "./pages/HomePage"
import SuperheroPage from "./pages/SuperheroPage"
import UserPage from "./pages/UserPage"
import AuthForm from "./components/auth/AuthForm"
import SuperheroForm from "./components/SuperheroForm"

function App() {
    return (
        <>
            <NavBar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/profile" element={<UserPage />} />

                    <Route path="/signIn" element={<AuthForm />} />

                    <Route
                        path="/superheroes/:id"
                        element={<SuperheroPage />}
                    />

                    <Route
                        path="/superhero/create"
                        element={<SuperheroForm />}
                    />

                    <Route
                        path="/superhero/edit/:id"
                        element={<SuperheroForm />}
                    />
                </Routes>
            </main>
        </>
    )
}

export default App
