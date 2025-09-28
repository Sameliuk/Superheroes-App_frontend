import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signInUser, signUpUser } from "../../services/api"
import "../../styles/AuthForm.css"

function AuthForm({ initialMode = "signIn", onAuthSuccess }) {
    const [mode, setMode] = useState(initialMode)
    const [formData, setFormData] = useState({
        fname: "",
        sname: "",
        email: "",
        password: "",
    })
    const [error, setError] = useState("")
    const navigate = useNavigate() // додаємо useNavigate

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            let user
            if (mode === "signIn") {
                user = await signInUser({
                    email: formData.email,
                    password: formData.password,
                })
            } else {
                user = await signUpUser({
                    fname: formData.fname,
                    sname: formData.sname,
                    email: formData.email,
                    password: formData.password,
                })
            }

            if (onAuthSuccess) onAuthSuccess(user)

            // редірект на профіль після успіху
            navigate("/profile")
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <div className="auth-form-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h2>{mode === "signIn" ? "Sign In" : "Sign Up"}</h2>

                {mode === "signUp" && (
                    <>
                        <label>
                            Name:
                            <input
                                type="text"
                                name="fname"
                                value={formData.fname}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Surname:
                            <input
                                type="text"
                                name="sname"
                                value={formData.sname}
                                onChange={handleChange}
                                required
                            />
                        </label>
                    </>
                )}

                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </label>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit">
                    {mode === "signIn" ? "Sign In" : "Sign Up"}
                </button>
            </form>

            <div className="auth-switch">
                {mode === "signIn" ? (
                    <p>
                        Don't have an account yet?{" "}
                        <span onClick={() => setMode("signUp")}>Sign Up</span>
                    </p>
                ) : (
                    <p>
                        Already have an account?{" "}
                        <span onClick={() => setMode("signIn")}>Sign In</span>
                    </p>
                )}
            </div>
        </div>
    )
}

export default AuthForm
