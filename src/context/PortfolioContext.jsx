import React, { createContext, useContext, useReducer } from 'react';
import { ACCENT_SWATCHES, SCULPTURE_MODES } from '../data/themeData';

const initialState = {
  sculptureMode: SCULPTURE_MODES[0].id, // 'wireframe'
  accentHex: ACCENT_SWATCHES[0].hex,    // '#d94e28'
  activeProject: null,
};

function portfolioReducer(state, action) {
  switch (action.type) {
    case 'SET_SCULPTURE_MODE':
      return { ...state, sculptureMode: action.payload };
    case 'SET_ACCENT_HEX':
      return { ...state, accentHex: action.payload };
    case 'OPEN_PROJECT':
      return { ...state, activeProject: action.payload };
    case 'CLOSE_PROJECT':
      return { ...state, activeProject: null };
    default:
      return state;
  }
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [state, dispatch] = useReducer(portfolioReducer, initialState);

  return (
    <PortfolioContext.Provider value={{ state, dispatch }}>
      {children}
    </PortfolioContext.Provider>
  );
}

// Custom hook to safely consume PortfolioContext
export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used inside a PortfolioProvider');
  }
  return context;
}