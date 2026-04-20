import React, { createContext, useReducer, useEffect } from 'react';
import { appReducer, initialState } from '../reducer/AppReducer';
import { fetchToken, fetchData } from '../services/api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        const token = await fetchToken();
        const data = await fetchData(token);
        if (isMounted) {
          dispatch({ type: 'SET_DATA', payload: data });
        }
      } catch (error) {
        if (isMounted) {
          dispatch({ type: 'SET_ERROR', payload: error.message });
        }
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
