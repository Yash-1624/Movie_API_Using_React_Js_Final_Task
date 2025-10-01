import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails } from '../redux/actions/movieActions';
import Loading from '../components/Loading';


export default function MovieDetailsPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { selected, loading, error } = useSelector(state => state.movies);


    useEffect(() => { if (id) dispatch(fetchMovieDetails(id)); }, [id]);


    if (loading) return <Loading />;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!selected) return null;


    const poster = selected.Poster && selected.Poster !== 'N/A' ? selected.Poster : 'https://via.placeholder.com/400x600?text=No+Image';


    return (
        <div className="row g-3">
            <div className="col-md-4">
                <img src={poster} alt={selected.Title} className="img-fluid" />
            </div>
            <div className="col-md-8">
                <h2>{selected.Title} <small className="text-muted">({selected.Year})</small></h2>
                <p><strong>Genre:</strong> {selected.Genre}</p>
                <p><strong>Released:</strong> {selected.Released}</p>
                <p><strong>Runtime:</strong> {selected.Runtime}</p>
                <p><strong>Director:</strong> {selected.Director}</p>
                <p><strong>Actors:</strong> {selected.Actors}</p>
                <p><strong>Plot:</strong> {selected.Plot}</p>
                <p><strong>Language:</strong> {selected.Language}</p>
                <p><strong>IMDB Rating:</strong> {selected.imdbRating}</p>
            </div>
        </div>
    );
}