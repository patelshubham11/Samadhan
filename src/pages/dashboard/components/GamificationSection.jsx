import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GamificationSection = ({ onViewAchievements = () => {} }) => {
  const [animatingBadge, setAnimatingBadge] = useState(null);

  // Mock gamification data
  const gamificationData = {
    totalPoints: 1247,
    level: 8,
    nextLevelPoints: 1500,
    pointsToNext: 253,
    recentBadges: [
      {
        id: 'mood-tracker',
        name: 'Mood Master',
        description: '7 days of mood logging',
        icon: 'Heart',
        color: 'text-error',
        bgColor: 'bg-error/10',
        earned: true,
        earnedDate: '2025-09-24'
      },
      {
        id: 'stress-warrior',
        name: 'Stress Warrior',
        description: 'Completed 5 breathing exercises',
        icon: 'Shield',
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        earned: true,
        earnedDate: '2025-09-23'
      },
      {
        id: 'community-helper',
        name: 'Community Helper',
        description: 'Helped 3 peers in forum',
        icon: 'Users',
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        earned: false,
        progress: 2,
        target: 3
      }
    ],
    streakMilestones: [
      { days: 7, achieved: true, icon: 'Flame' },
      { days: 14, achieved: true, icon: 'Fire' },
      { days: 30, achieved: false, icon: 'Crown' }
    ]
  };

  const progressPercentage = ((gamificationData?.totalPoints - (gamificationData?.nextLevelPoints - gamificationData?.pointsToNext)) / gamificationData?.pointsToNext) * 100;

  useEffect(() => {
    // Animate recently earned badges
    const recentBadge = gamificationData?.recentBadges?.find(badge => badge?.earned && badge?.earnedDate === '2025-09-24');
    if (recentBadge) {
      setAnimatingBadge(recentBadge?.id);
      const timer = setTimeout(() => setAnimatingBadge(null), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="breathing-card bg-gradient-to-br from-accent/5 to-success/5 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Your Progress</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewAchievements}
          iconName="Trophy"
          iconSize={16}
          className="floating-interaction"
        >
          All Badges
        </Button>
      </div>
      {/* Level Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-primary">{gamificationData?.level}</span>
            </div>
            <span className="text-sm font-medium text-foreground">Level {gamificationData?.level}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={16} className="text-accent" />
            <span className="text-sm font-semibold text-foreground">{gamificationData?.totalPoints?.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="w-full bg-muted rounded-full h-3 mb-2">
          <div 
            className="gradient-progress h-3 rounded-full transition-all duration-1000"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>
        
        <p className="text-xs text-muted-foreground text-center">
          {gamificationData?.pointsToNext} points to Level {gamificationData?.level + 1}
        </p>
      </div>
      {/* Recent Badges */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Recent Achievements</h4>
        <div className="grid grid-cols-3 gap-3">
          {gamificationData?.recentBadges?.map((badge) => (
            <div
              key={badge?.id}
              className={`text-center p-3 rounded-lg border transition-all duration-300 ${
                badge?.earned 
                  ? `${badge?.bgColor} border-transparent` 
                  : 'bg-muted/30 border-border'
              } ${animatingBadge === badge?.id ? 'animate-pulse scale-105' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                badge?.earned ? badge?.bgColor : 'bg-muted'
              }`}>
                <Icon 
                  name={badge?.icon} 
                  size={16} 
                  className={badge?.earned ? badge?.color : 'text-muted-foreground'} 
                />
              </div>
              <h5 className={`text-xs font-medium mb-1 ${
                badge?.earned ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {badge?.name}
              </h5>
              {!badge?.earned && badge?.progress !== undefined && (
                <div className="w-full bg-muted rounded-full h-1">
                  <div 
                    className="bg-primary h-1 rounded-full transition-all duration-300"
                    style={{ width: `${(badge?.progress / badge?.target) * 100}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Streak Milestones */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Streak Milestones</h4>
        <div className="flex items-center justify-between">
          {gamificationData?.streakMilestones?.map((milestone, index) => (
            <div key={index} className="text-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                milestone?.achieved 
                  ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
              }`}>
                <Icon name={milestone?.icon} size={20} />
              </div>
              <span className={`text-xs font-medium ${
                milestone?.achieved ? 'text-success' : 'text-muted-foreground'
              }`}>
                {milestone?.days}d
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamificationSection;