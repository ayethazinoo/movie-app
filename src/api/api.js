import axios from "axios"

export const api_key = '6e13c1bd48867f1ea09dccbfd4e4de89'

export const api = axios.create({
    baseURL : 'https://api.themoviedb.org/3'
})

