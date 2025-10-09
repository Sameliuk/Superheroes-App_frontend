const namePattern = /^[A-Za-zА-Яа-яЁёЇїІіЄєҐґ0-9\-–"' ?!]+$/

const safeTextPattern = /^[^<>\\{}[\]]+$/

export const validateTextField = (name, value) => {
    if (!value.trim()) {
        return `Поле "${name}" обов'язкове`
    }

    if (name === "nickname" || name === "real_name") {
        if (!namePattern.test(value.trim())) {
            return `Поле "${name}" містить недопустимі символи`
        }
    } else {
        if (!safeTextPattern.test(value.trim())) {
            return `Поле "${name}" містить заборонені символи`
        }
    }

    return null
}

export const validateImageUrl = (url) => {
    if (!url.trim()) return null
    const pattern = /^https?:\/\/.+\.(jpg|jpeg|png|gif)(\/.*)?(\?.*)?(#.*)?$/i
    return pattern.test(url.trim()) ? null : `Некоректна URL картинки: ${url}`
}

export const validateSuperheroForm = (formData, newImages) => {
    const requiredFields = [
        { name: "nickname", value: formData.nickname },
        { name: "real_name", value: formData.real_name },
        { name: "origin_description", value: formData.origin_description },
        { name: "superpowers", value: formData.superpowers },
        { name: "catch_phrase", value: formData.catch_phrase },
    ]

    for (const field of requiredFields) {
        const error = validateTextField(field.name, field.value)
        if (error) return error
    }

    const allImages = [
        ...(formData.images || []),
        ...newImages.filter((url) => url.trim() !== ""),
    ]
    if (allImages.length === 0) return "Потрібно додати принаймні одну картинку"

    for (const url of newImages) {
        const error = validateImageUrl(url)
        if (error) return error
    }

    return null
}

export function validateAuthForm(formData, mode) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
        return "Please enter a valid email."
    }

    if (!formData.password || formData.password.length < 6) {
        return "Password must be at least 6 characters long."
    }

    if (mode === "signUp") {
        if (!formData.fname || formData.fname.trim() === "") {
            return "First name is required."
        }
        if (!formData.sname || formData.sname.trim() === "") {
            return "Surname is required."
        }
    }

    return null
}
