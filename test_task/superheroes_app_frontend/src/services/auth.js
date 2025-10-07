export function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split(".")[1]))
    } catch (e) {
        console.error("JWT parse error:", e)
        return null
    }
}

export function getToken() {
    return localStorage.getItem("token")
}

export function setToken(token) {
    localStorage.setItem("token", token)
}

export function removeToken() {
    localStorage.removeItem("token")
}

export function getUserId() {
    const token = getToken()
    if (!token) return null
    const decoded = parseJwt(token)
    return decoded?.id || null
}

export function isLoggedIn() {
    return !!getUserId()
}
