import http from '../api/axios'

export default {
  list() {
    return http.get('/playlists')
  },
  getById(id) {
    return http.get(`/playlists/${id}`)
  },
  create(payload) {
    return http.post('/playlists', payload)
  },
  update(id, payload) {
    return http.put(`/playlists/${id}`, payload)
  },
  remove(id) {
    return http.delete(`/playlists/${id}`)
  },
  addSong(playlistId, songId) {
    return http.post(`/playlists/${playlistId}/songs`, { songId })
  },
  removeSong(playlistId, songId) {
    return http.delete(`/playlists/${playlistId}/songs/${songId}`)
  },
}
