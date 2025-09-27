import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';


const MoodSlider = ({ value, onChange, disabled = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredValue, setHoveredValue] = useState(null);

  const moodEmojis = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: 'text-red-500' },
    { value: 2, emoji: '😞', label: 'Sad', color: 'text-red-400' },
    { value: 3, emoji: '😕', label: 'Down', color: 'text-orange-500' },
    { value: 4, emoji: '😐', label: 'Neutral', color: 'text-yellow-500' },
    { value: 5, emoji: '🙂', label: 'Okay', color: 'text-yellow-400' },
    { value: 6, emoji: '😊', label: 'Good', color: 'text-green-400' },
    { value: 7, emoji: '😄', label: 'Happy', color: 'text-green-500' },
    { value: 8, emoji: '😁', label: 'Very Happy', color: 'text-green-600' },
    { value: 9, emoji: '🤗', label: 'Excited', color: 'text-blue-500' },
    { value: 10, emoji: '🥳', label: 'Amazing', color: 'text-purple-500' }
  ];

  const currentMood = moodEmojis?.find(mood => mood?.value === (hoveredValue || value)) || moodEmojis?.[4];

  const handleSliderChange = (e) => {
    const newValue = parseInt(e?.target?.value);
    onChange(newValue);
  };

  const handleMouseEnter = (moodValue) => {
    if (!disabled) {
      setHoveredValue(moodValue);
    }
  };

  const handleMouseLeave = () => {
    setHoveredValue(null);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Current Mood Display */}
      <div className="text-center mb-8">
        <motion.div
          key={currentMood?.value}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="text-8xl mb-4"
        >
          {currentMood?.emoji}
        </motion.div>
        <motion.h3
          key={`${currentMood?.value}-label`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`text-xl font-semibold ${currentMood?.color} mb-2`}
        >
          {currentMood?.label}
        </motion.h3>
        <p className="text-sm text-muted-foreground">
          How are you feeling today? ({currentMood?.value}/10)
        </p>
      </div>
      {/* Slider */}
      <div className="relative mb-6">
        <input
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={handleSliderChange}
          disabled={disabled}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, #ef4444 0%, #f59e0b 25%, #eab308 50%, #22c55e 75%, #8b5cf6 100%)`
          }}
        />
        
        {/* Mood Points */}
        <div className="flex justify-between mt-4 px-1">
          {moodEmojis?.map((mood) => (
            <motion.button
              key={mood?.value}
              type="button"
              onClick={() => !disabled && onChange(mood?.value)}
              onMouseEnter={() => handleMouseEnter(mood?.value)}
              onMouseLeave={handleMouseLeave}
              disabled={disabled}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`text-2xl transition-all duration-200 ${
                value === mood?.value ? 'opacity-100 scale-110' : 'opacity-60 hover:opacity-100'
              } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {mood?.emoji}
            </motion.button>
          ))}
        </div>
      </div>
      {/* Mood Scale Labels */}
      <div className="flex justify-between text-xs text-muted-foreground px-1">
        <span>Very Sad</span>
        <span>Amazing</span>
      </div>
    </div>
  );
};

export default MoodSlider;