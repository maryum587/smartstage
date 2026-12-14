
import { useState } from 'react'

function StageForm({ initialData, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        titre: initialData?.titre || '',
        entreprise: initialData?.entreprise || '',
        ville: initialData?.ville || '',
        domaine: initialData?.domaine || '',
        duree: initialData?.duree || '',
        description: initialData?.description || ''
    })

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        onSave(formData)
    }

    const inputClass = "w-full border border-[#DDD2E3] rounded-md p-3 focus:outline-none focus:border-[#80628F]"

    return (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E5DCE9] rounded-lg p-5 space-y-4">
            <h2 className="text-xl font-semibold text-[#30213A]">
                {initialData ? 'Modifier une offre' : 'Ajouter une offre'}
            </h2>

            <div>
                <label className="block text-sm font-medium mb-1">Titre du stage</label>
                <input name="titre" value={formData.titre} onChange={handleChange} className={inputClass} required />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Entreprise</label>
                <input name="entreprise" value={formData.entreprise} onChange={handleChange} className={inputClass} required />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Ville</label>
                <input name="ville" value={formData.ville} onChange={handleChange} className={inputClass} required />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Domaine</label>
                <input name="domaine" value={formData.domaine} onChange={handleChange} className={inputClass} required />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Durée</label>
                <input name="duree" value={formData.duree} onChange={handleChange} className={inputClass} required />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className={inputClass}
                    required
                />
            </div>

            <div className="flex gap-3">
                <button type="submit" className="bg-[#604276] hover:bg-[#49315A] text-white px-4 py-2 rounded-md">
                    Enregistrer
                </button>

                <button type="button" onClick={onCancel} className="bg-[#EEE6F2] text-[#604276] px-4 py-2 rounded-md">
                    Annuler
                </button>
            </div>
        </form>
    )
}

export default StageForm
