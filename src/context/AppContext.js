import React, { createContext, useState, useCallback } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState({
    balance: 0,
    totalDeposit: 0,
    totalWithdraw: 0,
    currency: 'EGP'
  });
  const [bets, setBets] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateUser = useCallback((userData) => {
    setUser(userData);
  }, []);

  const updateWallet = useCallback((walletData) => {
    setWallet(prev => ({ ...prev, ...walletData }));
  }, []);

  const updateBalance = useCallback((amount) => {
    setWallet(prev => ({
      ...prev,
      balance: prev.balance + amount
    }));
  }, []);

  const addBet = useCallback((bet) => {
    setBets(prev => [bet, ...prev]);
  }, []);

  const updateBet = useCallback((betId, updatedBet) => {
    setBets(prev => 
      prev.map(bet => bet.id === betId ? { ...bet, ...updatedBet } : bet)
    );
  }, []);

  const addReward = useCallback((reward) => {
    setRewards(prev => [reward, ...prev]);
  }, []);

  const setLoadingState = useCallback((value) => {
    setLoading(value);
  }, []);

  const setErrorState = useCallback((value) => {
    setError(value);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    updateUser,
    wallet,
    updateWallet,
    updateBalance,
    bets,
    addBet,
    updateBet,
    rewards,
    addReward,
    loading,
    setLoadingState,
    error,
    setErrorState,
    clearError
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
