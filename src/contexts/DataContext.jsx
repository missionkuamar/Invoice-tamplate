// src/contexts/DataContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultPortfolioData } from '../data/portfolioData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('creatorPortfolioData');
    return saved ? JSON.parse(saved) : defaultPortfolioData;
  });

  useEffect(() => {
    localStorage.setItem('creatorPortfolioData', JSON.stringify(data));
  }, [data]);

  const updateData = (newData) => {
    setData(newData);
  };

  const updateInstagram = (updates) => {
    setData({ ...data, instagram: { ...data.instagram, ...updates } });
  };

  const updateYoutube = (updates) => {
    setData({ ...data, youtube: { ...data.youtube, ...updates } });
  };

  const addReel = (reel) => {
    setData({ ...data, reels: [reel, ...data.reels] });
  };

  const deleteReel = (id) => {
    setData({ ...data, reels: data.reels.filter(r => r.id !== id) });
  };

  const addCollaboration = (collab) => {
    setData({ ...data, collaborations: [collab, ...data.collaborations] });
  };

  const updateCollaboration = (id, updates) => {
    setData({
      ...data,
      collaborations: data.collaborations.map(c => c.id === id ? { ...c, ...updates } : c)
    });
  };

  const deleteCollaboration = (id) => {
    setData({ ...data, collaborations: data.collaborations.filter(c => c.id !== id) });
  };

  const addToCalendar = (item) => {
    setData({ ...data, contentCalendar: [item, ...data.contentCalendar] });
  };

  const updateCalendarItem = (id, updates) => {
    setData({
      ...data,
      contentCalendar: data.contentCalendar.map(c => c.id === id ? { ...c, ...updates } : c)
    });
  };

  return (
    <DataContext.Provider value={{
      data,
      updateData,
      updateInstagram,
      updateYoutube,
      addReel,
      deleteReel,
      addCollaboration,
      updateCollaboration,
      deleteCollaboration,
      addToCalendar,
      updateCalendarItem
    }}>
      {children}
    </DataContext.Provider>
  );
};