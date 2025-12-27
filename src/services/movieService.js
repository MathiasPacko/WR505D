import apiClient from './api'
import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:8000'

export default {
  async getAll(page = 1, itemsPerPage = 15) {
    const response = await apiClient.get(`/movies?page=${page}&itemsPerPage=${itemsPerPage}`)
    return response.data
  },

  async getById(id) {
    const response = await apiClient.get(`/movies/${id}`)
    const movie = response.data
    console.log('Movie raw data:', movie)
    console.log('Movie actors (raw):', movie.actors)

    // Résoudre les IRIs des relations avec gestion d'erreur
    if (movie.actors && Array.isArray(movie.actors)) {
      console.log('Resolving actors IRIs...')
      movie.actors = await Promise.all(
        movie.actors.map(async (actorIri) => {
          if (typeof actorIri === 'string') {
            try {
              // Construire l'URL complète depuis l'IRI
              const url = `${BASE_URL}${actorIri}`
              console.log('Fetching actor from:', url)
              const actorResponse = await axios.get(url, {
                headers: {
                  'Accept': 'application/ld+json'
                }
              })
              return actorResponse.data
            } catch (error) {
              console.warn('Failed to load actor:', actorIri, error)
              return null
            }
          }
          return actorIri
        })
      )
      // Filter out null values
      movie.actors = movie.actors.filter(actor => actor !== null)
      console.log('Actors resolved:', movie.actors)
    }

    if (movie.categories && Array.isArray(movie.categories)) {
      movie.categories = await Promise.all(
        movie.categories.map(async (categoryIri) => {
          if (typeof categoryIri === 'string') {
            try {
              const url = `${BASE_URL}${categoryIri}`
              const categoryResponse = await axios.get(url, {
                headers: {
                  'Accept': 'application/ld+json'
                }
              })
              return categoryResponse.data
            } catch (error) {
              console.warn('Failed to load category:', categoryIri, error)
              return null
            }
          }
          return categoryIri
        })
      )
      // Filter out null values
      movie.categories = movie.categories.filter(category => category !== null)
    }

    if (movie.director && typeof movie.director === 'string') {
      try {
        const url = `${BASE_URL}${movie.director}`
        const directorResponse = await axios.get(url, {
          headers: {
            'Accept': 'application/ld+json'
          }
        })
        movie.director = directorResponse.data
      } catch (error) {
        console.warn('Failed to load director:', movie.director, error)
        movie.director = null
      }
    }

    return movie
  },

  async create(movie) {
    console.log('Creating movie with data:', movie)
    const response = await apiClient.post('/movies', movie, {
      headers: {
        'Content-Type': 'application/ld+json'
      }
    })
    console.log('Movie created:', response.data)
    return response.data
  },

  async update(id, movie) {
    console.log('Updating movie', id, 'with data:', movie)
    const response = await apiClient.patch(`/movies/${id}`, movie, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    })
    console.log('Movie updated:', response.data)
    return response.data
  },

  async delete(id) {
    await apiClient.delete(`/movies/${id}`)
  },

  async search(keyword) {
    const response = await apiClient.get(`/movies?name=${keyword}`)
    return response.data
  }
}
