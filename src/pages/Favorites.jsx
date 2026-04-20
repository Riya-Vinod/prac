import React from 'react';
import { MovieList } from '../components/MovieList';

export const Favorites = () => {
  return (
    <div>
      <h2>Favorites</h2>
      <MovieList filterFavorites={true} />
    </div>
  );
};
