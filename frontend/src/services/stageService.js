
const API_URL = 'http://localhost:3000/stages'

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        const message = Array.isArray(data?.message)
            ? data.message.join(', ')
            : data?.message

        throw new Error(message || `Erreur HTTP ${response.status}`)
    }

    return data
}

export function getStages() {
    return request(API_URL)
}

export function getStageById(id) {
    return request(`${API_URL}/${id}`)
}

export function getStagesByVille(ville) {
    return request(`${API_URL}/ville/${encodeURIComponent(ville)}`)
}

export function createStage(data) {
    return request(API_URL, {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

export function updateStage(id, data) {
    return request(`${API_URL}/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data)
    })
}

export function deleteStage(id) {
    return request(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
}
