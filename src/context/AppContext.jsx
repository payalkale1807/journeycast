import React, { createContext, useContext, useState } from 'react';
import mockData from '../data/mockData.json';
import { api } from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(mockData.user);
  const [podcasts, setPodcasts] = useState(mockData.recentPodcasts);
  const [achievements, setAchievements] = useState(mockData.achievements);
  const [selectedPodcast, setSelectedPodcast] = useState(
    mockData.recentPodcasts[0]
  );

  // Draft podcast being created
  const [activeDraft, setActiveDraft] = useState({
    destination: 'Downtown Work Commute',
    distanceKm: 14.5,
    durationMin: 35,
    availableLearningTimeMin: 30,
    topic: 'Artificial Intelligence',
    style: 'Documentary',
    voice: 'Professor Sage',
    isCalculated: true,
  });

  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'info') => {
    setNotification({
      message,
      type,
      id: Date.now(),
    });

    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const addXp = (amount, reason) => {
    setUser((prev) => {
      let newXp = prev.currentXp + amount;
      let newLevel = prev.level;
      let nextLevelXp = prev.nextLevelXp;

      if (newXp >= nextLevelXp) {
        newLevel += 1;
        newXp = newXp - nextLevelXp;
        nextLevelXp = Math.floor(nextLevelXp * 1.25);

        showNotification(
          `LEVEL UP! You are now Level ${newLevel}! 🎉`,
          'success'
        );
      } else {
        showNotification(
          `+${amount} XP: ${reason}! 🌟`,
          'success'
        );
      }

      return {
        ...prev,
        level: newLevel,
        currentXp: newXp,
        nextLevelXp,
      };
    });
  };

  const toggleFavorite = (id) => {
    setPodcasts((prev) =>
      prev.map((pod) =>
        pod.id === id
          ? { ...pod, isFavorite: !pod.isFavorite }
          : pod
      )
    );
  };

  const deletePodcast = (id) => {
    setPodcasts((prev) => prev.filter((pod) => pod.id !== id));

    showNotification(
      'Podcast removed from inventory',
      'info'
    );
  };

  // REAL travel calculation using browser location + backend + Google Routes API
  const calculateJourneyStats = async (destinationName) => {
    if (!destinationName?.trim()) {
      throw new Error('Please enter a destination');
    }

    if (!navigator.geolocation) {
      throw new Error(
        'Location services are not supported by this browser'
      );
    }

    // Get user's current location
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        resolve,
        reject,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });

    const origin = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };

    // Call our backend
    const result = await api.calculateJourney({
      origin,
      destination: destinationName.trim(),
    });

    const {
      distanceKm,
      durationMin,
    } = result.route;

    // Reserve some of the journey for listening/learning
    const availableLearningTimeMin = Math.max(
      10,
      Math.floor(durationMin * 0.85)
    );

    // Update the active podcast draft
    setActiveDraft((prev) => ({
      ...prev,
      destination: destinationName.trim(),
      distanceKm,
      durationMin,
      availableLearningTimeMin,
      isCalculated: true,
    }));

    addXp(25, 'Travel Route Calculated');

    return result.route;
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
      thumbnail: newPod.topic.toLowerCase().includes('ai')
        ? 'brain'
        : newPod.topic.toLowerCase().includes('cyber')
          ? 'shield'
          : newPod.topic.toLowerCase().includes('sys')
            ? 'database'
            : 'scroll',
      isFavorite: false,
      voice: newPod.voice || 'Professor Sage',
      destination: newPod.destination,
      transcript: [
        {
          time: 0,
          text: `Welcome Explorer! In this ${newPod.style} episode, we embark on a journey through ${newPod.topic}.`,
        },
        {
          time: 6,
          text: `As you travel towards ${newPod.destination}, imagine the core principles acting as building blocks in an expansive quest.`,
        },
        {
          time: 14,
          text: `Understanding ${newPod.topic} empowers you to solve complex real-world puzzles with ease and efficiency.`,
        },
        {
          time: 22,
          text: `Keep expanding your knowledge inventory! Great explorers never stop learning.`,
        },
      ],
    };

    setPodcasts((prev) => [created, ...prev]);
    setSelectedPodcast(created);

    setUser((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        podcastsCreated: prev.stats.podcastsCreated + 1,
        journeys: prev.stats.journeys + 1,
      },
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
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);