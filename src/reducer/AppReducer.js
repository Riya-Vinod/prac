export const initialState = {
  movies: [],
  loading: true,
  error: null,
};

export const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_DATA':
      return { ...state, movies: action.payload, loading: false };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD_MOVIE':
      return { ...state, movies: [...state.movies, action.payload] };
    case 'DELETE_MOVIE':
      return { ...state, movies: state.movies.filter(m => m.id !== action.payload) };
    case 'TOGGLE_WATCHED':
      return {
        ...state,
        movies: state.movies.map(m =>
          m.id === action.payload ? { ...m, watched: !m.watched } : m
        ),
      };
    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        movies: state.movies.map(m =>
          m.id === action.payload ? { ...m, favorite: !m.favorite } : m
        ),
      };
    default:
      return state;
  }
};
