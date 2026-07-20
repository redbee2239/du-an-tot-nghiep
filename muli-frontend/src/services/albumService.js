import axios from 'axios'

const API_URL = 'http://localhost:8080/api/albums'

export const getAlbums = () => axios.get(API_URL)

export const createAlbum = (album) =>
    axios.post(API_URL, album)

export const updateAlbum = (id, album) =>
    axios.put(`${API_URL}/${id}`, album)

export const deleteAlbum = (id) =>
    axios.delete(`${API_URL}/${id}`)