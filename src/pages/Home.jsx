import React from 'react';
import { MovieForm } from '../components/MovieForm';
import { MovieList } from '../components/MovieList';

export const Home = () => {
  return (
    <div>
      <h2>Home / All Movies</h2>
      <MovieForm />
      <hr />
      <MovieList filterFavorites={false} />
    </div>
  );
};
