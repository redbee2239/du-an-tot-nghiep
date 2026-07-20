import axios from 'axios'

const API_URL = 'http://localhost:8080/api/genres'

export const getGenres = () => axios.get(API_URL)

export const createGenre = (genre) =>
    axios.post(API_URL, genre)

export const updateGenre = (id, genre) =>
    axios.put(`${API_URL}/${id}`, genre)

export const deleteGenre = (id) =>
    axios.delete(`${API_URL}/${id}`)