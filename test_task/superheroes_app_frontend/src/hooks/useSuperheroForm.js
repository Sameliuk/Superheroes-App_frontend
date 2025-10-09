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
        if (isEdit && superhero) {
            setFormData({
                nickname: superhero.nickname || "",
                real_name: superhero.real_name || "",
                origin_description: superhero.origin_description || "",
                superpowers: superhero.superpowers || "",
                catch_phrase: superhero.catch_phrase || "",
                images: superhero.images || [],
            })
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

    const removeNewImage = (index) => {
        setNewImages((prev) => prev.filter((_, i) => i !== index))
    }

    const buildPayload = () => {
        const baseData = {
            nickname: formData.nickname,
            real_name: formData.real_name,
            origin_description: formData.origin_description,
            superpowers: formData.superpowers,
            catch_phrase: formData.catch_phrase,
        }

        if (!isEdit) {
            return {
                ...baseData,
                images: newImages.filter((url) => url.trim() !== ""),
            }
        }

        return {
            ...baseData,
            images: formData.images,
            newImages: newImages.filter((url) => url.trim() !== ""),
            removeImageIds,
        }
    }

    return {
        isEdit,
        formData,
        handleChange,
        newImages,
        handleNewImageChange,
        addNewImageField,
        removeNewImage,
        removeExistingImage,
        buildPayload,
    }
}
