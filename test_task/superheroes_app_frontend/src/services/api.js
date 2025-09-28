const BASE_URL = "http://localhost:3000/"

// допоміжна функція для заголовків з токеном
const getAuthHeaders = () => {
    const token = localStorage.getItem("token") // JWT
    return {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
    }
}

// ==================== Superheroes API ====================

// Отримати всіх супергероїв (з пагінацією)
export const getAllSuperheroes = async (page = 1) => {
    const response = await fetch(`${BASE_URL}superheroes?page=${page}`, {
        headers: getAuthHeaders(),
    })
    if (!response.ok) throw new Error("Failed to fetch superheroes")
    return response.json()
}

// Пошук супергероїв за ім’ям
export const searchSuperheroes = async (name) => {
    const response = await fetch(
        `${BASE_URL}superheroes?name=${encodeURIComponent(name)}`,
        {
            headers: getAuthHeaders(),
        }
    )
    if (!response.ok) throw new Error("Failed to search superheroes")
    return response.json()
}

export const getSingleSuperhero = async (id) => {
    const response = await fetch(`${BASE_URL}superheroes/${id}`, {
        headers: getAuthHeaders(),
    })
    if (!response.ok) throw new Error("Failed to fetch superhero")
    return response.json()
}

export const createSuperhero = async (superheroData) => {
    const response = await fetch(`${BASE_URL}superheroes/create`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(superheroData),
    })
    if (!response.ok) throw new Error("Failed to create superhero")
    return response.json()
}

export const updateSuperhero = async (id, superheroData) => {
    const response = await fetch(`${BASE_URL}superheroes/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(superheroData),
    })
    if (!response.ok) throw new Error("Failed to update superhero")
    return response.json()
}

export const deleteSuperhero = async (id) => {
    const response = await fetch(`${BASE_URL}superheroes/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    })
    if (!response.ok) throw new Error("Failed to delete superhero")
    return response.json()
}

// Superheroes конкретно користувача
export const getUserSuperheroes = async () => {
    const response = await fetch(`${BASE_URL}superheroes/?mine=true`, {
        headers: getAuthHeaders(),
    })
    if (!response.ok) throw new Error("Failed to fetch user superheroes")
    return response.json()
}

export const getUserFavorites = async (userId) => {
    const response = await fetch(`${BASE_URL}users/${userId}/favorites`, {
        headers: getAuthHeaders(),
    })
    if (!response.ok) throw new Error("Failed to fetch favorites")
    return response.json()
}

// ==================== Auth API ====================

// Логін
export const signInUser = async ({ email, password }) => {
    const response = await fetch(`${BASE_URL}users/signIn`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) throw new Error(data.message || "Помилка авторизації")

    localStorage.setItem("token", data.token)
    return data.user
}

// Реєстрація
export const signUpUser = async ({ fname, sname, email, password }) => {
    const response = await fetch(`${BASE_URL}users/signUp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fname, sname, email, password }),
    })

    const data = await response.json()

    if (!response.ok) throw new Error(data.message || "Помилка реєстрації")

    localStorage.setItem("token", data.token)
    return data.user
}

export const addToFavorites = async (userId, superheroId) => {
    const response = await fetch(`${BASE_URL}users/${userId}/favorites`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ userId, superheroId }),
    })
    if (!response.ok) throw new Error("Failed to add favorite")
    return response.json()
}

export const removeFromFavorites = async (userId, superheroId) => {
    const response = await fetch(
        `${BASE_URL}users/${userId}/favorites/${superheroId}`,
        {
            method: "DELETE",
            headers: getAuthHeaders(),
        }
    )
    if (!response.ok) throw new Error("Failed to remove from favorites")
    return response.json()
}
