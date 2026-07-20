import http from '../api/axios'

export default {
  getPlans() {
    return http.get('/premium-plans')
  },
  createMomoPayment(planId) {
    return http.post('/payments/momo/create', { planId })
  },
  getPaymentHistory() {
    return http.get('/payments/me')
  },
  getMembership() {
    return http.get('/memberships/me')
  },
}
