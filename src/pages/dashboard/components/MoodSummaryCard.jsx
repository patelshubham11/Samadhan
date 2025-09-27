import React, { useState, useEffect } from 'react';

import Button from '../../../components/ui/Button';

const MoodSummaryCard = ({ onLogMood = () => {} }) => {
  const [currentMood, setCurrentMood] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Mock today's mood data
  const todayMood = {
    emoji: "😊",
    label: "Good",
    value: 7,
    color: "text-success",
    bgColor: "bg-success/10",
    note: "Feeling productive and focused today!"
  };

  const moodEmojis = ["😢", "😟", "😐", "🙂", "😊", "😄", "🤩"];
  const moodLabels = ["Very Sad", "Sad", "Neutral", "Okay", "Good", "Great", "Amazing"];

  useEffect(() => {
    setCurrentMood(todayMood);
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!currentMood) return null;

  return (
    <div className="breathing-card bg-gradient-to-br from-primary/5 to-secondary/5 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Today's Mood</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onLogMood}
          iconName="Plus"
          iconSize={16}
          className="floating-interaction"
        >
          Update
        </Button>
      </div>
      <div className="text-center mb-6">
        <div className={`text-6xl mb-3 transform transition-all duration-500 ${isAnimating ? 'scale-110' : 'scale-100'}`}>
          {currentMood?.emoji}
        </div>
        <h4 className={`text-xl font-semibold mb-2 ${currentMood?.color}`}>
          {currentMood?.label}
        </h4>
        <div className="flex items-center justify-center space-x-2 mb-3">
          <div className="flex space-x-1">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i < currentMood?.value ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">{currentMood?.value}/10</span>
        </div>
      </div>
      {currentMood?.note && (
        <div className={`${currentMood?.bgColor} rounded-lg p-3 mb-4`}>
          <p className="text-sm text-foreground italic">"{currentMood?.note}"</p>
        </div>
      )}
      <div className="grid grid-cols-7 gap-1">
        {moodEmojis?.map((emoji, index) => (
          <div
            key={index}
            className={`text-center p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-muted ${
              index === currentMood?.value - 1 ? 'bg-primary/10 ring-2 ring-primary/20' : ''
            }`}
            onClick={() => {
              setCurrentMood({
                ...currentMood,
                emoji,
                label: moodLabels?.[index],
                value: index + 1
              });
              setIsAnimating(true);
              setTimeout(() => setIsAnimating(false), 500);
            }}
          >
            <div className="text-lg">{emoji}</div>
            <div className="text-xs text-muted-foreground mt-1">{index + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodSummaryCard;