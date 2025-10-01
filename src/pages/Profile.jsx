import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import MovieCard from '../components/MovieCard';


export default function Profile() {
    const user = useSelector(state => state.auth.user);
    const favorites = useSelector(state => state.movies.favorites);


    return (
        <div>
            <h2 className="mb-3">Profile</h2>
            <p><strong>Email:</strong> {user?.email}</p>
            <h4 className="mt-4">Favorites / Watchlist</h4>
            <div className="row g-3">
                {favorites.length === 0 ? (
                    <div className="col-12"><p>No favorites yet. Add movies to your favorites.</p></div>
                ) : favorites.map(m => (
                    <div key={m.imdbID} className="col-sm-6 col-md-4 col-lg-3">
                        <MovieCard movie={m} />
                    </div>
                ))}
            </div>
        </div>
    );
}