import { useState } from "react"
import { useAuthForm } from "../../hooks/useAuthForm"
import { validateAuthForm } from "../../utils/validation"
import "../../styles/AuthForm.css"

function AuthForm({ initialMode = "signIn", onAuthSuccess }) {
    const {
        mode,
        setMode,
        formData,
        handleChange,
        handleSubmit: originalSubmit,
        error: serverError,
        loading,
    } = useAuthForm({ initialMode, onAuthSuccess })

    const [validationError, setValidationError] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        const validationErr = validateAuthForm(formData, mode)
        if (validationErr) {
            setValidationError(validationErr)
            return
        }

        setValidationError(null)
        originalSubmit(e)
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

                {/* Відображаємо валідаційні та серверні помилки */}
                {(validationError || serverError) && (
                    <p className="auth-error">
                        {validationError || serverError}
                    </p>
                )}

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Loading..."
                        : mode === "signIn"
                        ? "Sign In"
                        : "Sign Up"}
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
