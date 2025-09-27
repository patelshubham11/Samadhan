import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WellnessStreakCard = ({ onViewAnalytics = () => {} }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  // Mock streak data
  const streakData = {
    currentStreak: 12,
    longestStreak: 28,
    wellnessPoints: 1247,
    todayCompleted: true,
    weeklyGoal: 7,
    weeklyProgress: 5
  };

  const getStreakLevel = () => {
    if (streakData.currentStreak >= 30) return { level: 'Master', color: 'text-success', bgColor: 'bg-success/10', icon: 'Crown' };
    if (streakData.currentStreak >= 14) return { level: 'Champion', color: 'text-primary', bgColor: 'bg-primary/10', icon: 'Trophy' };
    if (streakData.currentStreak >= 7) return { level: 'Rising', color: 'text-secondary', bgColor: 'bg-secondary/10', icon: 'TrendingUp' };
    return { level: 'Starter', color: 'text-accent', bgColor: 'bg-accent/10', icon: 'Star' };
  };

  const streakLevel = getStreakLevel();

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="breathing-card bg-gradient-to-br from-accent/5 to-warning/5 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Wellness Streak</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewAnalytics}
          iconName="BarChart3"
          iconSize={16}
          className="floating-interaction"
        >
          Analytics
        </Button>
      </div>

      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-16 h-16 ${streakLevel.bgColor} rounded-full mb-3 transform transition-all duration-500 ${isAnimating ? 'scale-110 rotate-12' : 'scale-100'}`}>
          <Icon name={streakLevel.icon} size={32} className={streakLevel.color} />
        </div>
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Icon name="Flame" size={20} className="text-accent" />
          <span className="text-3xl font-bold text-foreground">{streakData.currentStreak}</span>
          <span className="text-lg text-muted-foreground">days</span>
        </div>
        <p className={`text-sm font-medium ${streakLevel.color} mb-1`}>{streakLevel.level} Level</p>
        <p className="text-xs text-muted-foreground">Longest: {streakData.longestStreak} days</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Wellness Points</span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={16} className="text-accent" />
            <span className="font-semibold text-foreground">{streakData.wellnessPoints.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">This Week</span>
          <span className="text-sm font-medium text-foreground">{streakData.weeklyProgress}/{streakData.weeklyGoal}</span>
        </div>

        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="gradient-progress h-2 rounded-full transition-all duration-1000"
            style={{ width: `${(streakData.weeklyProgress / streakData.weeklyGoal) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${streakData.todayCompleted ? 'bg-success' : 'bg-muted'} transition-all duration-300`} />
        <span className="text-sm text-muted-foreground">
          {streakData.todayCompleted ? 'Today completed!' : 'Complete today\'s activities'}
        </span>
        {streakData.todayCompleted && (
          <Icon name="CheckCircle" size={16} className="text-success" />
        )}
      </div>
    </div>
  );
};

export default WellnessStreakCard;