import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const MovieList = ({ filterFavorites }) => {
  const { state, dispatch } = useContext(AppContext);

  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;

  const moviesToDisplay = filterFavorites
    ? state.movies.filter(m => m.favorite)
    : state.movies;

  return (
    <div>
      {moviesToDisplay.map(movie => (
        <div key={movie.id}>
          <span>{movie.name} ({movie.year}) - {movie.watched ? "Watched" : "Unwatched"} - {movie.favorite ? "Favorited" : "Not Favorited"} </span>
          <button onClick={() => dispatch({ type: 'TOGGLE_WATCHED', payload: movie.id })}>
            Toggle Watched
          </button>
          <button onClick={() => dispatch({ type: 'TOGGLE_FAVORITE', payload: movie.id })}>
            Toggle Favorite
          </button>
          <button onClick={() => dispatch({ type: 'DELETE_MOVIE', payload: movie.id })}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
