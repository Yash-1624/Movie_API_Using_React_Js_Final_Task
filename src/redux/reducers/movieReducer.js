const initialState = {
    movies: [],      // ✅ must be an array
    popular: [],     // ✅ add this if you use popular movies
    movieDetails: {},
    loading: false,
    error: null,
};


export default function movieReducer(state = initialState, action) {
    switch (action.type) {
        case 'MOVIE_REQUEST':
            return { ...state, loading: true, error: null };
        case 'MOVIE_FAILURE':
            return { ...state, loading: false, error: action.payload };
        case 'SET_POPULAR':
            return { ...state, loading: false, popular: action.payload };
        case 'SET_SEARCH_RESULTS':
            return { ...state, loading: false, searchResults: action.payload };
        case 'SET_SELECTED':
            return { ...state, loading: false, selected: action.payload };
        case 'TOGGLE_FAVORITE': {
            const already = state.favorites.find(f => f.imdbID === action.payload.imdbID);
            const favs = already ? state.favorites.filter(f => f.imdbID !== action.payload.imdbID) : [...state.favorites, action.payload];
            return { ...state, favorites: favs };
        }

        case "FETCH_POPULAR_MOVIES_SUCCESS":
            return {
                ...state,
                loading: false,
                popular: action.payload || [],  // ✅ fallback to empty array
            };
        default:
            return state;
    }
}