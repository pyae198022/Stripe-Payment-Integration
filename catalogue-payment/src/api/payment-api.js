import axios from "axios"

const API_BASE =    process.env.REACT_APP_API_URL || "http://localhost:8080/api/payments"

export function createPaymentIntent(payload) {
    return axios.post(`${API_BASE}/create`, payload)
}