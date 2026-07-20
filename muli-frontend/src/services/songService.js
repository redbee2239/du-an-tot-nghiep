import http from '../api/axios'

export default {
  list(params) {
    return http.get('/songs', { params })
  },
  getById(id) {
    return http.get(`/songs/${id}`)
  },
  search(keyword) {
    return http.get('/songs/search', { params: { q: keyword } })
  },
  byArtist(artistId) {
    return http.get(`/artists/${artistId}/songs`)
  },
  byAlbum(albumId) {
    return http.get(`/albums/${albumId}/songs`)
  },
  byGenre(genreId) {
    return http.get(`/genres/${genreId}/songs`)
  },
  incrementPlayCount(id) {
    return http.post(`/songs/${id}/play-count`)
  },
  toggleFavorite(id) {
    return http.post(`/songs/${id}/favorite`)
  },
  getFavorites() {
    return http.get('/favorites')
  },
  getHistory() {
    return http.get('/history')
  },
}
