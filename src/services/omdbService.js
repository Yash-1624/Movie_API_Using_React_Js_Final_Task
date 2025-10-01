import axios from 'axios';


const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';


if (!API_KEY) console.warn('REACT_APP_OMDB_API_KEY is not defined. Add it to your .env file.');


export const searchMoviesApi = async (query) => {
    try {
        const res = await axios.get(BASE_URL, { params: { apikey: API_KEY, s: query, type: 'movie' } });
        return res.data;
    } catch (err) {
        throw err;
    }
};


export const fetchMovieById = async (imdbID) => {
    try {
        const res = await axios.get(BASE_URL, { params: { apikey: API_KEY, i: imdbID, plot: 'full' } });
        return res.data;
    } catch (err) {
        throw err;
    }
};


export const fetchMovieByTitle = async (title) => {
    try {
        const res = await axios.get(BASE_URL, { params: { apikey: API_KEY, t: title, plot: 'short' } });
        return res.data;
    } catch (err) {
        throw err;
    }
};