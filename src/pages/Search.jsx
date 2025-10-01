import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies } from '../redux/actions/movieActions';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import useDebounce from '../utils/debounce';


export default function Search() {
    const dispatch = useDispatch();
    const { searchResults, loading, error } = useSelector(state => state.movies);
    const [query, setQuery] = useState('');
    const debounce = useDebounce();


    useEffect(() => {
        debounce('search', () => dispatch(searchMovies(query)), 600);
    }, [query]); // eslint-disable-line react-hooks/exhaustive-deps


    return (
        <div>
            <h2 className="mb-3">Search Movies</h2>
            <div className="mb-3">
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Start typing a movie title..." className="form-control" />
            </div>
            {loading && <Loading />}
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="row g-3">
                {searchResults && searchResults.length > 0 ? searchResults.map(m => (
                    <div className="col-sm-6 col-md-4 col-lg-3" key={m.imdbID}>
                        <MovieCard movie={m} />
                    </div>
                )) : (<div className="col-12">{query ? <p>No results</p> : <p>Type to search movies</p>}</div>)}
            </div>
        </div>
    );
}