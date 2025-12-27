import apiClient from './api'
import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:8000'

export default {
  async getAll(page = 1, itemsPerPage = 30) {
    const response = await apiClient.get(`/actors?page=${page}&itemsPerPage=${itemsPerPage}`)
    return response.data
  },

  async getById(id) {
    const response = await apiClient.get(`/actors/${id}`)
    const actor = response.data
    console.log('Actor raw data:', actor)
    console.log('Actor movies (raw):', actor.movies)

    // Résoudre les IRIs des movies avec gestion d'erreur
    if (actor.movies && Array.isArray(actor.movies)) {
      console.log('Resolving movies IRIs...')
      actor.movies = await Promise.all(
        actor.movies.map(async (movieIri) => {
          if (typeof movieIri === 'string') {
            try {
              const url = `${BASE_URL}${movieIri}`
              console.log('Fetching movie from:', url)
              const movieResponse = await axios.get(url, {
                headers: {
                  'Accept': 'application/ld+json'
                }
              })
              return movieResponse.data
            } catch (error) {
              console.warn('Failed to load movie:', movieIri, error)
              return null
            }
          }
          return movieIri
        })
      )
      // Filter out null values
      actor.movies = actor.movies.filter(movie => movie !== null)
      console.log('Movies resolved:', actor.movies)
    }

    return actor
  },

  async create(actor) {
    const response = await apiClient.post('/actors', actor)
    return response.data
  },

  async update(id, actor) {
    const response = await apiClient.patch(`/actors/${id}`, actor, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    })
    return response.data
  },

  async delete(id) {
    await apiClient.delete(`/actors/${id}`)
  }
}
