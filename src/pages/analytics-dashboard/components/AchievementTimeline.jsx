import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementTimeline = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const achievements = [
    {
      id: 1,
      title: "7-Day Streak Master",
      description: "Completed wellness activities for 7 consecutive days",
      type: "streak",
      date: "2025-09-26",
      points: 100,
      icon: "Flame",
      color: "bg-primary",
      rarity: "common"
    },
    {
      id: 2,
      title: "Meditation Enthusiast",
      description: "Completed 20 meditation sessions",
      type: "milestone",
      date: "2025-09-24",
      points: 150,
      icon: "Brain",
      color: "bg-secondary",
      rarity: "uncommon"
    },
    {
      id: 3,
      title: "Stress Warrior",
      description: "Successfully managed 10 stress alerts",
      type: "achievement",
      date: "2025-09-22",
      points: 200,
      icon: "Shield",
      color: "bg-success",
      rarity: "rare"
    },
    {
      id: 4,
      title: "Community Helper",
      description: "Helped 5 peers in the community forum",
      type: "social",
      date: "2025-09-20",
      points: 75,
      icon: "Users",
      color: "bg-accent",
      rarity: "common"
    },
    {
      id: 5,
      title: "Wellness Explorer",
      description: "Tried all available wellness tools",
      type: "exploration",
      date: "2025-09-18",
      points: 250,
      icon: "Compass",
      color: "bg-purple-500",
      rarity: "epic"
    },
    {
      id: 6,
      title: "Early Bird",
      description: "Completed morning wellness routine 10 times",
      type: "habit",
      date: "2025-09-15",
      points: 120,
      icon: "Sunrise",
      color: "bg-orange-500",
      rarity: "uncommon"
    }
  ];

  const wellnessPoints = [
    { date: "2025-09-15", points: 120, total: 120 },
    { date: "2025-09-18", points: 250, total: 370 },
    { date: "2025-09-20", points: 75, total: 445 },
    { date: "2025-09-22", points: 200, total: 645 },
    { date: "2025-09-24", points: 150, total: 795 },
    { date: "2025-09-26", points: 100, total: 895 }
  ];

  const getRarityBadge = (rarity) => {
    const rarityConfig = {
      common: { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-300' },
      uncommon: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-300' },
      rare: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-300' },
      epic: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-300' },
      legendary: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-300' }
    };
    
    return rarityConfig?.[rarity] || rarityConfig?.common;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date?.toLocaleDateString();
  };

  const totalPoints = wellnessPoints?.[wellnessPoints?.length - 1]?.total || 0;
  const recentPoints = wellnessPoints?.slice(-7)?.reduce((sum, item) => sum + item?.points, 0);

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Achievement Timeline</h3>
          <p className="text-sm text-muted-foreground">Your wellness journey milestones and rewards</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <div className="flex items-center bg-muted rounded-lg p-1">
            {['week', 'month', 'all']?.map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? "default" : "ghost"}
                size="xs"
                onClick={() => setSelectedPeriod(period)}
                className="text-xs capitalize"
              >
                {period}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Points Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="Star" size={20} className="text-primary" />
          </div>
          <div className="text-2xl font-bold text-primary">{totalPoints}</div>
          <div className="text-xs text-muted-foreground">Total Points</div>
        </div>

        <div className="text-center p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg border border-secondary/20">
          <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="TrendingUp" size={20} className="text-secondary" />
          </div>
          <div className="text-2xl font-bold text-secondary">{recentPoints}</div>
          <div className="text-xs text-muted-foreground">This Week</div>
        </div>

        <div className="text-center p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20 col-span-2 lg:col-span-1">
          <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="Award" size={20} className="text-accent" />
          </div>
          <div className="text-2xl font-bold text-accent">{achievements?.length}</div>
          <div className="text-xs text-muted-foreground">Achievements</div>
        </div>
      </div>
      {/* Achievement Timeline */}
      <div className="space-y-4">
        <h4 className="font-semibold text-foreground flex items-center">
          <Icon name="Clock" size={16} className="mr-2 text-primary" />
          Recent Achievements
        </h4>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-6">
            {achievements?.map((achievement, index) => {
              const rarityStyle = getRarityBadge(achievement?.rarity);
              
              return (
                <div key={achievement?.id} className="relative flex items-start space-x-4">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 w-12 h-12 ${achievement?.color} rounded-full flex items-center justify-center shadow-lg`}>
                    <Icon name={achievement?.icon} size={20} color="white" />
                    {index === 0 && (
                      <div className="absolute -inset-1 bg-primary/20 rounded-full animate-ping" />
                    )}
                  </div>
                  {/* Achievement Card */}
                  <div className="flex-1 bg-muted/30 rounded-lg p-4 floating-interaction">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h5 className="font-semibold text-foreground">{achievement?.title}</h5>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${rarityStyle?.bg} ${rarityStyle?.text} ${rarityStyle?.border}`}>
                            {achievement?.rarity}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{achievement?.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>{formatDate(achievement?.date)}</span>
                          <div className="flex items-center space-x-1">
                            <Icon name="Star" size={12} className="text-accent" />
                            <span className="font-medium text-accent">+{achievement?.points} points</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Next Milestones */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Target" size={16} className="mr-2 text-primary" />
          Next Milestones
        </h4>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">14-Day Streak</span>
              <span className="text-xs text-muted-foreground">7/14 days</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-1">
              <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: '50%' }} />
            </div>
            <span className="text-xs text-muted-foreground">+200 points</span>
          </div>
          
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Meditation Master</span>
              <span className="text-xs text-muted-foreground">32/50 sessions</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-1">
              <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: '64%' }} />
            </div>
            <span className="text-xs text-muted-foreground">+300 points</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementTimeline;