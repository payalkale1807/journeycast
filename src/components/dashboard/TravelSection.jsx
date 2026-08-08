import React, { useState, useEffect } from 'react';
import PixelCard from '../pixel/PixelCard';
import PixelInput from '../pixel/PixelInput';
import PixelButton from '../pixel/PixelButton';
import { MapPin, Clock, Compass, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TravelSection = () => {
  const {
    activeDraft,
    calculateJourneyStats,
    showNotification,
  } = useApp();

  const [destinationInput, setDestinationInput] = useState(
    activeDraft.destination || ''
  );

  const [isCalculating, setIsCalculating] = useState(false);

  // Animated display values
  const [displayTime, setDisplayTime] = useState(
    activeDraft.durationMin || 0
  );

  const [displayDist, setDisplayDist] = useState(
    activeDraft.distanceKm || 0
  );

  const [displayLearnTime, setDisplayLearnTime] = useState(
    activeDraft.availableLearningTimeMin || 0
  );

  const handleCalculate = async () => {
    if (!destinationInput.trim() || isCalculating) return;

    setIsCalculating(true);

    try {
      // Call the real Google Routes API through our backend
      const route = await calculateJourneyStats(destinationInput);

      const targetDist = route.distanceKm;
      const targetTime = route.durationMin;
      const targetLearn = Math.max(
        10,
        Math.floor(targetTime * 0.85)
      );

      // Animate numbers from current values to new values
      let step = 0;

      const interval = setInterval(() => {
        step += 1;

        setDisplayDist((prev) =>
          Math.min(
            targetDist,
            +(prev + targetDist / 12).toFixed(1)
          )
        );

        setDisplayTime((prev) =>
          Math.min(
            targetTime,
            Math.round(prev + targetTime / 12)
          )
        );

        setDisplayLearnTime((prev) =>
          Math.min(
            targetLearn,
            Math.round(prev + targetLearn / 12)
          )
        );

        if (step >= 12) {
          clearInterval(interval);

          setDisplayDist(targetDist);
          setDisplayTime(targetTime);
          setDisplayLearnTime(targetLearn);

          setIsCalculating(false);
        }
      }, 40);

    } catch (error) {
      console.error('Journey calculation failed:', error);

      setIsCalculating(false);

      showNotification(
        error.message || 'Unable to calculate your journey',
        'error'
      );
    }
  };

  useEffect(() => {
    setDisplayDist(activeDraft.distanceKm);
    setDisplayTime(activeDraft.durationMin);
    setDisplayLearnTime(activeDraft.availableLearningTimeMin);
  }, [activeDraft]);

  return (
    <PixelCard>
      <div className="space-y-3">
        <label className="font-pixel-body font-bold text-sm text-slate-800 block">
          Where are you travelling today?
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <PixelInput
            value={destinationInput}
            onChange={(e) => setDestinationInput(e.target.value)}
            placeholder="Search Google Maps location (e.g. Tokyo Station, Park Drive)..."
            icon={MapPin}
            onKeyDown={(e) =>
              e.key === 'Enter' && handleCalculate()
            }
          />

          <PixelButton
            variant="mint"
            onClick={handleCalculate}
            disabled={isCalculating}
            className="whitespace-nowrap"
          >
            {isCalculating
              ? 'CALCULATING...'
              : 'CALCULATE JOURNEY'}

            <ArrowRight className="w-4 h-4" />
          </PixelButton>
        </div>
      </div>

      {/* Calculated Travel Metrics Display */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">

        {/* Travel Time */}
        <div className="bg-white border-2 border-slate-900 p-3 shadow-[2px_2px_0px_#0F172A] flex items-center gap-3">
          <div className="p-2 bg-indigo-100 border border-slate-900 text-indigo-700">
            <Clock className="w-5 h-5" />
          </div>

          <div>
            <span className="font-pixel-body text-xs font-semibold text-slate-600 block">
              Travel Time
            </span>

            <span className="font-pixel-heading text-sm md:text-base text-slate-900">
              {displayTime} mins
            </span>
          </div>
        </div>

        {/* Distance */}
        <div className="bg-white border-2 border-slate-900 p-3 shadow-[2px_2px_0px_#0F172A] flex items-center gap-3">
          <div className="p-2 bg-amber-100 border border-slate-900 text-amber-700">
            <Compass className="w-5 h-5" />
          </div>

          <div>
            <span className="font-pixel-body text-xs font-semibold text-slate-600 block">
              Distance
            </span>

            <span className="font-pixel-heading text-sm md:text-base text-slate-900">
              {displayDist} km
            </span>
          </div>
        </div>

        {/* Learning Time */}
        <div className="bg-white border-2 border-slate-900 p-3 shadow-[2px_2px_0px_#0F172A] flex items-center gap-3">
          <div className="p-2 bg-emerald-100 border border-slate-900 text-emerald-700">
            <Clock className="w-5 h-5" />
          </div>

          <div>
            <span className="font-pixel-body text-xs font-semibold text-slate-600 block">
              Learning Time
            </span>

            <span className="font-pixel-heading text-sm md:text-base text-emerald-800">
              {displayLearnTime} mins
            </span>
          </div>
        </div>

      </div>
    </PixelCard>
  );
};

export default TravelSection;