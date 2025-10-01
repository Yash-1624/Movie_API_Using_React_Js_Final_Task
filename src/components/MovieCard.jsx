import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/actions/movieActions';


export default function MovieCard({ movie }) {
    const dispatch = useDispatch();
    const favorites = useSelector(state => state.movies.favorites);
    const isFav = favorites.some(f => f.imdbID === movie.imdbID);


    const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Image';


    return (
        <div className="card h-100">
            <img src={poster} className="card-img-top movie-poster" alt={movie.Title} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{movie.Title}</h5>
                <p className="mb-1">{movie.Year}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <Link to={`/movie/${movie.imdbID}`} className="btn btn-sm btn-outline-primary">Details</Link>
                    <button onClick={() => dispatch(toggleFavorite(movie))} className={`btn btn-sm ${isFav ? 'btn-danger' : 'btn-outline-success'}`}>
                        {isFav ? 'Remove' : 'Favorite'}
                    </button>
                </div>
            </div>
        </div>
    );
}