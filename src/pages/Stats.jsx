import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

export const Stats = () => {
  const { state } = useContext(AppContext);

  const totalMovies = state.movies.reduce((acc) => acc + 1, 0);
  const watchedMovies = state.movies.filter(m => m.watched).reduce((acc) => acc + 1, 0);

  useEffect(() => {
    window.appState = {
      totalMovies,
      watchedMovies,
    };
  }, [totalMovies, watchedMovies]);

  return (
    <div>
      <h2>Statistics</h2>
      <div data-testid="total-movies">Total Movies: {totalMovies}</div>
      <div data-testid="watched-movies">Watched Movies: {watchedMovies}</div>
    </div>
  );
};
