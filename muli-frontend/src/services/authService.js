import http from '../api/axios'

export default {
  login(credentials) {
    return http.post('/auth/login', credentials, { skipAuth: true })
  },
  register(payload) {
    return http.post('/auth/register', payload, { skipAuth: true })
  },
  getProfile() {
    return http.get('/users/me')
  },
  updateProfile(payload) {
    return http.put('/users/me', payload)
  },
  changePassword(payload) {
    return http.put('/users/me/password', payload)
  },
}
