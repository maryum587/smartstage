
import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import StageCard from './components/StageCard'
import StageForm from './components/StageForm'
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage
} from './services/stageService'

function App() {
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState('')
  const [recherche, setRecherche] = useState('')
  const [ville, setVille] = useState('')
  const [selectedStage, setSelectedStage] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingStage, setEditingStage] = useState(null)

  const detailsRef = useRef(null)
  const formRef = useRef(null)

  async function chargerStages() {
    try {
      setErreur('')
      setStages(await getStages())
    } catch (error) {
      setErreur('Impossible de charger les offres.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    chargerStages()
  }, [])

  useEffect(() => {
    if (selectedStage) {
      detailsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }, [selectedStage])

  useEffect(() => {
    if (showForm) {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }, [showForm])

  async function voirDetails(id) {
    try {
      const stage = await getStageById(id)
      setSelectedStage(stage)
      setShowForm(false)
      setErreur('')
    } catch (error) {
      setErreur('Impossible de charger les détails du stage.')
    }
  }

  function fermerDetails() {
    setSelectedStage(null)
  }

  function ajouterStage() {
    setEditingStage(null)
    setShowForm(true)
    setSelectedStage(null)
  }

  function modifierStage(stage) {
    setEditingStage(stage)
    setShowForm(true)
    setSelectedStage(null)
  }

  function annulerFormulaire() {
    setShowForm(false)
    setEditingStage(null)
  }

  async function enregistrerStage(data) {
    try {
      if (editingStage) {
        await updateStage(editingStage.id, data)
      } else {
        await createStage(data)
      }

      setShowForm(false)
      setEditingStage(null)
      await chargerStages()
    } catch (error) {
      setErreur(error.message || 'Impossible d’enregistrer le stage.')
    }
  }

  async function supprimerStage(id) {
    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer cette offre ?'
    )

    if (!confirmation) return

    try {
      await deleteStage(id)

      if (selectedStage?.id === id) {
        setSelectedStage(null)
      }

      await chargerStages()
    } catch (error) {
      setErreur(error.message || 'Impossible de supprimer le stage.')
    }
  }

  const villes = [...new Set(stages.map((stage) => stage.ville))]

  const stagesFiltres = stages.filter((stage) => {
    const correspondRecherche = stage.titre
      .toLowerCase()
      .includes(recherche.toLowerCase())

    const correspondVille = ville === '' || stage.ville === ville

    return correspondRecherche && correspondVille
  })

  function reinitialiserFiltres() {
    setRecherche('')
    setVille('')
  }

  return (
    <div className="min-h-screen bg-[#F7F4F8]">
      <Header />

      <main className="max-w-6xl mx-auto px-5 py-8">

        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-[#30213A]">
            Offres de stage
          </h2>

          <button
            onClick={ajouterStage}
            className="bg-[#604276] hover:bg-[#49315A] text-white px-4 py-2 rounded-md"
          >
            Ajouter une offre
          </button>
        </div>

        {showForm && (
          <div ref={formRef} className="mb-6 scroll-mt-6">
            <StageForm
              key={editingStage ? editingStage.id : 'nouveau'}
              initialData={editingStage}
              onSave={enregistrerStage}
              onCancel={annulerFormulaire}
            />
          </div>
        )}

        <div className="bg-white border border-[#E5DCE9] p-4 rounded-lg mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

            <input
              type="text"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher par titre..."
              className="border border-[#DDD2E3] rounded-md p-3 focus:outline-none focus:border-[#80628F]"
            />

            <select
              value={ville}
              onChange={(e) => setVille(e.target.value)}
              className="border border-[#DDD2E3] rounded-md p-3 focus:outline-none focus:border-[#80628F]"
            >
              <option value="">Toutes les villes</option>
              {villes.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>

          </div>

          <button
            onClick={reinitialiserFiltres}
            className="mt-3 bg-[#EEE6F2] text-[#604276] px-4 py-2 rounded-md"
          >
            Réinitialiser
          </button>
        </div>

        {erreur && (
          <p className="text-red-700 mb-4">{erreur}</p>
        )}

        {loading ? (
          <p className="text-[#604276]">Chargement des offres...</p>
        ) : (
          <>
            <p className="text-sm text-gray-600 mb-4">
              {stagesFiltres.length} offre(s) trouvée(s)
            </p>

            {stagesFiltres.length === 0 ? (
              <p className="text-gray-600">Aucune offre trouvée.</p>
            ) : (
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stagesFiltres.map((stage) => (
                  <StageCard
                    key={stage.id}
                    stage={stage}
                    onView={voirDetails}
                    onEdit={modifierStage}
                    onDelete={supprimerStage}
                  />
                ))}
              </section>
            )}
          </>
        )}

        {selectedStage && (
          <section
            ref={detailsRef}
            className="bg-white border border-[#E5DCE9] rounded-lg p-5 mt-6 scroll-mt-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#30213A]">
                Détails du stage
              </h2>

              <button
                onClick={fermerDetails}
                className="bg-[#EEE6F2] text-[#604276] px-3 py-2 rounded-md"
              >
                Fermer
              </button>
            </div>

            <h3 className="text-lg font-semibold text-[#604276]">
              {selectedStage.titre}
            </h3>

            <p className="mt-2">Entreprise : {selectedStage.entreprise}</p>
            <p>Ville : {selectedStage.ville}</p>
            <p>Domaine : {selectedStage.domaine}</p>
            <p>Durée : {selectedStage.duree}</p>
            <p className="mt-3">Description : {selectedStage.description}</p>
          </section>
        )}

      </main>
    </div>
  )
}

export default App
