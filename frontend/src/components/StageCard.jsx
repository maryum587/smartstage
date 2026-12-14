
function StageCard({ stage, onView, onEdit, onDelete }) {
    function handleKeyDown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onView(stage.id)
        }
    }

    return (
        <article
            onClick={() => onView(stage.id)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="button"
            className="bg-white border border-[#E5DCE9] rounded-lg p-5 cursor-pointer hover:border-[#80628F]"
        >
            <h2 className="text-lg font-semibold text-[#30213A]">
                {stage.titre}
            </h2>

            <p className="text-[#604276] font-medium mt-2">
                {stage.entreprise}
            </p>

            <p className="text-sm text-gray-600 mt-2">Ville : {stage.ville}</p>
            <p className="text-sm text-gray-600">Domaine : {stage.domaine}</p>
            <p className="text-sm text-gray-600">Durée : {stage.duree}</p>

            <div className="flex flex-wrap gap-2 mt-5">
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onView(stage.id)
                    }}
                    className="bg-[#604276] hover:bg-[#49315A] text-white px-3 py-2 rounded-md text-sm"
                >
                    Détails
                </button>

                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onEdit(stage)
                    }}
                    className="bg-[#EEE6F2] hover:bg-[#E0D3E8] text-[#604276] px-3 py-2 rounded-md text-sm"
                >
                    Modifier
                </button>

                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onDelete(stage.id)
                    }}
                    className="bg-[#F7EAEA] hover:bg-[#F0DADA] text-[#995D65] px-3 py-2 rounded-md text-sm"
                >
                    Supprimer
                </button>
            </div>
        </article>
    )
}

export default StageCard
