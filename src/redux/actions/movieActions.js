import { searchMoviesApi, fetchMovieById, fetchMovieByTitle } from '../../services/omdbService';
import axios from "axios";

export const fetchPopularMovies = () => async (dispatch) => {
    // Curated list for "popular" (you can modify)
    const popularList = [
        'The Dark Knight', 'Inception', 'The Shawshank Redemption', 'The Godfather', 'The Matrix', 'Avengers: Endgame', 'Interstellar', 'Forrest Gump'
    ];


    dispatch({ type: 'MOVIE_REQUEST' });
    try {
        const promises = popularList.map(title => fetchMovieByTitle(title));
        const results = await Promise.all(promises);
        // Filter out failed/invalid responses
        const valid = results.filter(r => r && r.Response !== 'False');
        dispatch({ type: 'SET_POPULAR', payload: valid });
    } catch (err) {
        dispatch({ type: 'MOVIE_FAILURE', payload: err.message || 'Failed to fetch popular movies' });
    }
};


export const searchMovies = (query) => async (dispatch) => {
    if (!query || query.trim().length < 1) {
        dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] });
        return;
    }
    dispatch({ type: 'MOVIE_REQUEST' });
    try {
        const res = await searchMoviesApi(query);
        if (res.Response === 'False') {
            dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] });
        } else {
            dispatch({ type: 'SET_SEARCH_RESULTS', payload: res.Search });
        }
    } catch (err) {
        dispatch({ type: 'MOVIE_FAILURE', payload: err.message || 'Search failed' });
    }
};


// ✅ Fetch single movie details
export const fetchMovieDetails = (id) => async (dispatch) => {
    dispatch({ type: "FETCH_POPULAR_MOVIES_REQUEST" });
    try {
        const res = await axios.get(
            `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&s=marvel`
        );

        dispatch({
            type: "FETCH_POPULAR_MOVIES_SUCCESS",
            payload: res.data.Search || [],  // ✅ ensure array
        });
    } catch (error) {
        dispatch({ type: "FETCH_POPULAR_MOVIES_FAILURE", payload: error.message });
    }
};


export const toggleFavorite = (movie) => (dispatch) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: movie });
};