import "../styles/SuperheroForm.css"
import { validateSuperheroForm } from "../utils/validation"
import { useSuperheroForm } from "../hooks/useSuperheroForm"

function SuperheroForm({ superhero, onSubmit, onClose }) {
    const {
        isEdit,
        formData,
        handleChange,
        newImages,
        handleNewImageChange,
        addNewImageField,
        removeExistingImage,
        removeNewImage,
        buildPayload,
    } = useSuperheroForm(superhero)

    const handleSubmit = (e) => {
        e.preventDefault()
        const error = validateSuperheroForm(formData, newImages)
        if (error) {
            alert(error)
            return
        }

        onSubmit(buildPayload())
        if (onClose) onClose()
    }

    return (
        <form onSubmit={handleSubmit} className="superhero-form">
            <h2>{isEdit ? "Edit Superhero" : "Create Superhero"}</h2>

            <label>
                Nickname:
                <input
                    type="text"
                    name="nickname"
                    value={formData.nickname}
                    onChange={handleChange}
                    placeholder="Nickname"
                    required
                />
            </label>

            <label>
                Real Name:
                <input
                    type="text"
                    name="real_name"
                    value={formData.real_name}
                    onChange={handleChange}
                    placeholder="Real Name"
                    required
                />
            </label>

            <label>
                Origin Description:
                <textarea
                    name="origin_description"
                    value={formData.origin_description}
                    onChange={handleChange}
                    placeholder="Origin Description"
                />
            </label>

            <label>
                Superpowers:
                <textarea
                    name="superpowers"
                    value={formData.superpowers}
                    onChange={handleChange}
                    placeholder="Superpowers"
                />
            </label>

            <label>
                Catch Phrase:
                <input
                    type="text"
                    name="catch_phrase"
                    value={formData.catch_phrase}
                    onChange={handleChange}
                    placeholder="Catch Phrase"
                />
            </label>

            {isEdit && formData.images.length > 0 && (
                <div className="existing-images">
                    <label>Existing Images:</label>
                    {formData.images.map((img) => (
                        <div key={img.id} className="image-row">
                            <input type="text" value={img.url} readOnly />
                            <button
                                type="button"
                                onClick={() => removeExistingImage(img.id)}
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="new-images">
                <label>{isEdit ? "New Images:" : "Images:"}</label>
                {newImages.map((url, index) => (
                    <div key={index} className="image-row">
                        <input
                            type="text"
                            value={url}
                            onChange={(e) =>
                                handleNewImageChange(index, e.target.value)
                            }
                            placeholder="Image URL"
                        />
                        <button
                            type="button"
                            onClick={() => removeNewImage(index)}
                        >
                            ✕
                        </button>
                    </div>
                ))}
                <button
                    type="button"
                    className="add-image-btn"
                    onClick={addNewImageField}
                >
                    + Add another image
                </button>
            </div>

            <div className="form-buttons">
                <button type="button" onClick={onClose}>
                    Cancel
                </button>
                <button type="submit">{isEdit ? "Save" : "Create"}</button>
            </div>
        </form>
    )
}

export default SuperheroForm
