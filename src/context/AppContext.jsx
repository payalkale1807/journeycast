import React, { createContext, useContext, useState } from 'react';
import mockData from '../data/mockData.json';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(mockData.user);
  const [podcasts, setPodcasts] = useState(mockData.recentPodcasts);
  const [achievements, setAchievements] = useState(mockData.achievements);
  const [selectedPodcast, setSelectedPodcast] = useState(mockData.recentPodcasts[0]);
  
  // Draft podcast being created
  const [activeDraft, setActiveDraft] = useState({
    destination: 'Downtown Work Commute',
    distanceKm: 14.5,
    durationMin: 35,
    availableLearningTimeMin: 30,
    topic: 'Artificial Intelligence',
    style: 'Documentary',
    voice: 'Professor Sage',
    isCalculated: true
  });

  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const addXp = (amount, reason) => {
    setUser(prev => {
      let newXp = prev.currentXp + amount;
      let newLevel = prev.level;
      let nextLevelXp = prev.nextLevelXp;

      if (newXp >= nextLevelXp) {
        newLevel += 1;
        newXp = newXp - nextLevelXp;
        nextLevelXp = Math.floor(nextLevelXp * 1.25);
        showNotification(`LEVEL UP! You are now Level ${newLevel}! 🎉`, 'success');
      } else {
        showNotification(`+${amount} XP: ${reason}! 🌟`, 'success');
      }

      return {
        ...prev,
        level: newLevel,
        currentXp: newXp,
        nextLevelXp: nextLevelXp
      };
    });
  };

  const toggleFavorite = (id) => {
    setPodcasts(prev =>
      prev.map(pod =>
        pod.id === id ? { ...pod, isFavorite: !pod.isFavorite } : pod
      )
    );
  };

  const deletePodcast = (id) => {
    setPodcasts(prev => prev.filter(pod => pod.id !== id));
    showNotification('Podcast removed from inventory', 'info');
  };

  const calculateJourneyStats = (destinationName) => {
    // Find preset or create realistic calculation
    const preset = mockData.travelPresets.find(
      p => p.name.toLowerCase().includes(destinationName.toLowerCase()) || destinationName.toLowerCase().includes(p.name.toLowerCase())
    );

    const distanceKm = preset ? preset.distanceKm : Math.floor(Math.random() * 45 + 5);
    const durationMin = preset ? preset.durationMin : Math.floor(distanceKm * 2.2 + 8);
    const availableLearningTimeMin = Math.max(10, Math.floor(durationMin * 0.85));

    setActiveDraft(prev => ({
      ...prev,
      destination: destinationName,
      distanceKm,
      durationMin,
      availableLearningTimeMin,
      isCalculated: true
    }));

    addXp(25, 'Travel Route Calculated');
  };

  const createPodcast = (newPod) => {
    const created = {
      id: `pod-${Date.now()}`,
      title: `${newPod.topic} & Deep Dive`,
      topic: newPod.topic,
      style: `${newPod.style} Style`,
      duration: `${newPod.availableLearningTimeMin}:00`,
      durationSec: newPod.availableLearningTimeMin * 60,
      createdDate: 'Just Now',
      thumbnail: newPod.topic.toLowerCase().includes('ai') ? 'brain' : 
                 newPod.topic.toLowerCase().includes('cyber') ? 'shield' : 
                 newPod.topic.toLowerCase().includes('sys') ? 'database' : 'scroll',
      isFavorite: false,
      voice: newPod.voice || 'Professor Sage',
      destination: newPod.destination,
      transcript: [
        { time: 0, text: `Welcome Explorer! In this ${newPod.style} episode, we embark on an journey through ${newPod.topic}.` },
        { time: 6, text: `As you travel towards ${newPod.destination}, imagine the core principles acting as building blocks in an expansive quest.` },
        { time: 14, text: `Understanding ${newPod.topic} empowers you to solve complex real-world puzzles with ease and efficiency.` },
        { time: 22, text: `Keep expanding your knowledge inventory! Great explorers never stop learning.` }
      ]
    };

    setPodcasts(prev => [created, ...prev]);
    setSelectedPodcast(created);
    setUser(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        podcastsCreated: prev.stats.podcastsCreated + 1,
        journeys: prev.stats.journeys + 1
      }
    }));
    addXp(100, 'New AI Podcast Created');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        podcasts,
        achievements,
        selectedPodcast,
        setSelectedPodcast,
        activeDraft,
        setActiveDraft,
        calculateJourneyStats,
        toggleFavorite,
        deletePodcast,
        createPodcast,
        addXp,
        notification,
        showNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
