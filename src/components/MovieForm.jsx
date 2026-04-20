import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const MovieForm = () => {
  const { dispatch } = useContext(AppContext);
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      setErrorText('Name: letters only allowed');
      return;
    }
    if (!/^\d{4}$/.test(year)) {
      setErrorText('Year: must be 4 digits');
      return;
    }
    setErrorText('');
    dispatch({
      type: 'ADD_MOVIE',
      payload: {
        id: Date.now(),
        name,
        year,
        watched: false,
        favorite: false
      }
    });
    setName('');
    setYear('');
  };

  return (
    <div>
      <h3>Add a Movie</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Movie Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit">Add Movie</button>
      </form>
      {errorText && <div style={{ color: 'red' }}>{errorText}</div>}
    </div>
  );
};
