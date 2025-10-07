import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signInUser, signUpUser } from "../services/api"

export const useAuthForm = ({ initialMode = "signIn", onAuthSuccess }) => {
    const [mode, setMode] = useState(initialMode)
    const [formData, setFormData] = useState({
        fname: "",
        sname: "",
        email: "",
        password: "",
    })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setLoading(true)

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

            navigate("/profile")
        } catch (err) {
            setError(err.response?.data?.error || err.message)
        } finally {
            setLoading(false)
        }
    }

    return {
        mode,
        setMode,
        formData,
        handleChange,
        handleSubmit,
        error,
        loading,
    }
}
