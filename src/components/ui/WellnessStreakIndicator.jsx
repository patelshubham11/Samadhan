import React, { useState } from 'react';
import Icon from '../AppIcon';

const WellnessStreakIndicator = ({ 
  currentStreak = 7, 
  wellnessPoints = 245, 
  todayCompleted = true,
  onViewDetails = () => {} 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStreakLevel = () => {
    if (currentStreak >= 30) return { level: 'Master', color: 'text-success', bgColor: 'bg-success/10' };
    if (currentStreak >= 14) return { level: 'Champion', color: 'text-primary', bgColor: 'bg-primary/10' };
    if (currentStreak >= 7) return { level: 'Rising', color: 'text-secondary', bgColor: 'bg-secondary/10' };
    return { level: 'Starter', color: 'text-accent', bgColor: 'bg-accent/10' };
  };

  const streakLevel = getStreakLevel();

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  return (
    <>
      {/* Desktop Streak Indicator */}
      <div className="hidden md:flex items-center space-x-4 px-4 py-2 bg-muted/50 rounded-lg border border-border">
        <div 
          className="flex items-center space-x-2 cursor-pointer floating-interaction"
          onClick={toggleExpanded}
        >
          <div className={`w-8 h-8 ${streakLevel?.bgColor} rounded-full flex items-center justify-center`}>
            <Icon name="Flame" size={16} className={streakLevel?.color} />
          </div>
          <div className="text-sm">
            <span className="font-semibold text-foreground">{currentStreak}</span>
            <span className="text-muted-foreground ml-1">day streak</span>
          </div>
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center space-x-2">
          <Icon name="Star" size={14} className="text-accent" />
          <span className="text-sm font-medium text-foreground">{wellnessPoints}</span>
          <span className="text-xs text-muted-foreground">pts</span>
        </div>

        {todayCompleted && (
          <div className="flex items-center">
            <Icon name="CheckCircle" size={16} className="text-success" />
          </div>
        )}

        {isExpanded && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-lg elevation-2 p-4 z-10">
            <div className="text-center mb-4">
              <div className={`w-12 h-12 ${streakLevel?.bgColor} rounded-full flex items-center justify-center mx-auto mb-2`}>
                <Icon name="Trophy" size={24} className={streakLevel?.color} />
              </div>
              <h3 className="font-semibold text-foreground">{streakLevel?.level} Level</h3>
              <p className="text-sm text-muted-foreground">{currentStreak} consecutive days</p>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Wellness Points</span>
                <span className="font-semibold text-foreground">{wellnessPoints}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Today's Status</span>
                <div className="flex items-center space-x-1">
                  <Icon name={todayCompleted ? "CheckCircle" : "Circle"} size={14} className={todayCompleted ? "text-success" : "text-muted-foreground"} />
                  <span className="text-sm text-foreground">{todayCompleted ? "Complete" : "Pending"}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onViewDetails}
              className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors"
            >
              View Full Analytics →
            </button>
          </div>
        )}
      </div>
      {/* Mobile Streak Indicator */}
      <div className="md:hidden fixed top-20 left-4 z-40">
        <div 
          className="flex items-center space-x-2 bg-card border border-border rounded-full px-3 py-2 shadow-md cursor-pointer floating-interaction"
          onClick={toggleExpanded}
        >
          <div className={`w-6 h-6 ${streakLevel?.bgColor} rounded-full flex items-center justify-center`}>
            <Icon name="Flame" size={12} className={streakLevel?.color} />
          </div>
          <span className="text-sm font-semibold text-foreground">{currentStreak}</span>
          {todayCompleted && (
            <Icon name="CheckCircle" size={14} className="text-success" />
          )}
        </div>

        {isExpanded && (
          <div className="absolute top-full left-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-lg elevation-2 p-4">
            <div className="text-center mb-4">
              <div className={`w-10 h-10 ${streakLevel?.bgColor} rounded-full flex items-center justify-center mx-auto mb-2`}>
                <Icon name="Trophy" size={20} className={streakLevel?.color} />
              </div>
              <h3 className="font-semibold text-foreground">{streakLevel?.level}</h3>
              <p className="text-sm text-muted-foreground">{currentStreak} day streak</p>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Points</span>
                <span className="font-semibold text-foreground">{wellnessPoints}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Today</span>
                <span className={`text-sm font-medium ${todayCompleted ? 'text-success' : 'text-muted-foreground'}`}>
                  {todayCompleted ? 'Complete' : 'Pending'}
                </span>
              </div>
            </div>

            <button
              onClick={onViewDetails}
              className="w-full text-sm text-primary font-medium"
            >
              View Analytics →
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default WellnessStreakIndicator;