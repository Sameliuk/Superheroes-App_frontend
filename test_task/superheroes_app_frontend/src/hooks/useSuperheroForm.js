import { useState, useEffect } from "react"

export function useSuperheroForm(superhero) {
    const isEdit = !!superhero
    const [formData, setFormData] = useState({
        nickname: "",
        real_name: "",
        origin_description: "",
        superpowers: "",
        catch_phrase: "",
        images: [],
    })
    const [newImages, setNewImages] = useState([""])
    const [removeImageIds, setRemoveImageIds] = useState([])

    useEffect(() => {
        if (isEdit) {
            setFormData({ ...superhero })
        }
    }, [superhero, isEdit])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleNewImageChange = (index, value) => {
        const updated = [...newImages]
        updated[index] = value
        setNewImages(updated)
    }

    const addNewImageField = () => {
        setNewImages((prev) => [...prev, ""])
    }

    const removeExistingImage = (id) => {
        setRemoveImageIds((prev) => [...prev, id])
        setFormData((prev) => ({
            ...prev,
            images: prev.images.filter((img) => img.id !== id),
        }))
    }

    const buildPayload = () => ({
        ...formData,
        newImages: newImages.filter((url) => url.trim() !== ""),
        removeImageIds,
    })

    return {
        isEdit,
        formData,
        handleChange,
        newImages,
        handleNewImageChange,
        addNewImageField,
        removeExistingImage,
        buildPayload,
    }
}
