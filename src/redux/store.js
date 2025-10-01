import { createStore, applyMiddleware } from 'redux';
import {thunk} from 'redux-thunk';
import rootReducer from './rootReducer';


// Simple localStorage persist
const loadState = () => {
    try {
        const serialized = localStorage.getItem('movie_app_state_v1');
        if (!serialized) return undefined;
        return JSON.parse(serialized);
    } catch (err) {
        return undefined;
    }
};


const saveState = (state) => {
    try {
        const serialized = JSON.stringify({ auth: state.auth, movies: { favorites: state.movies.favorites } });
        localStorage.setItem('movie_app_state_v1', serialized);
    } catch (err) { }
};


const persisted = loadState();


const store = createStore(rootReducer, persisted, applyMiddleware(thunk));


store.subscribe(() => {
    saveState(store.getState());
});


export default store;