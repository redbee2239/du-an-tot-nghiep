import axios from "axios";

const API_URL = 'http://localhost:8080/api/artists'

export const getArtists = () => {
    return axios.get(API_URL)
}