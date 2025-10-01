import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPopularMovies } from "../redux/actions/movieActions";

function Popular() {
    const dispatch = useDispatch();
    const { popular, loading, error } = useSelector((state) => state.movies);

    useEffect(() => {
        dispatch(fetchPopularMovies());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="row">
            {popular?.length > 0 ? (
                popular.map((movie) => (
                    <div key={movie.imdbID} className="col-md-3">
                        <div className="card mb-3">
                            <img
                                src={movie.Poster}
                                alt={movie.Title}
                                className="card-img-top"
                            />
                            <div className="card-body">
                                <h5 className="card-title">{movie.Title}</h5>
                                <p>{movie.Year}</p>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <p>No popular movies found</p>
            )}
        </div>
    );
}

export default Popular;
