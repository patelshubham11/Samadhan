import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeeklyMoodTrends = ({ onViewFullAnalytics = () => {} }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Mock weekly mood data
  const weeklyData = [
    { day: 'Mon', mood: 6, energy: 7, stress: 4, emoji: '🙂' },
    { day: 'Tue', mood: 8, energy: 8, stress: 3, emoji: '😊' },
    { day: 'Wed', mood: 5, energy: 6, stress: 6, emoji: '😐' },
    { day: 'Thu', mood: 7, energy: 7, stress: 5, emoji: '🙂' },
    { day: 'Fri', mood: 9, energy: 9, stress: 2, emoji: '😄' },
    { day: 'Sat', mood: 8, energy: 8, stress: 3, emoji: '😊' },
    { day: 'Sun', mood: 7, energy: 6, stress: 4, emoji: '🙂' }
  ];

  const getMoodColor = (mood) => {
    if (mood >= 8) return 'var(--color-success)';
    if (mood >= 6) return 'var(--color-primary)';
    if (mood >= 4) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  const getAverageMood = () => {
    const total = weeklyData?.reduce((sum, day) => sum + day?.mood, 0);
    return (total / weeklyData?.length)?.toFixed(1);
  };

  const getMoodTrend = () => {
    const recent = weeklyData?.slice(-3)?.reduce((sum, day) => sum + day?.mood, 0) / 3;
    const earlier = weeklyData?.slice(0, 3)?.reduce((sum, day) => sum + day?.mood, 0) / 3;
    return recent > earlier ? 'improving' : recent < earlier ? 'declining' : 'stable';
  };

  const trend = getMoodTrend();
  const trendConfig = {
    improving: { icon: 'TrendingUp', color: 'text-success', text: 'Improving' },
    declining: { icon: 'TrendingDown', color: 'text-error', text: 'Needs attention' },
    stable: { icon: 'Minus', color: 'text-primary', text: 'Stable' }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg">{data?.emoji}</span>
            <span className="font-medium text-foreground">{label}</span>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-foreground">Mood: {data?.mood}/10</p>
            <p className="text-sm text-muted-foreground">Energy: {data?.energy}/10</p>
            <p className="text-sm text-muted-foreground">Stress: {data?.stress}/10</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="breathing-card bg-gradient-to-br from-muted/30 to-muted/10 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Weekly Mood Trends</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewFullAnalytics}
          iconName="BarChart3"
          iconSize={16}
          className="floating-interaction"
        >
          Full Analytics
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground mb-1">{getAverageMood()}</div>
          <p className="text-sm text-muted-foreground">Average Mood</p>
        </div>
        <div className="text-center">
          <div className={`flex items-center justify-center space-x-1 mb-1 ${trendConfig?.[trend]?.color}`}>
            <Icon name={trendConfig?.[trend]?.icon} size={16} />
            <span className="text-sm font-medium">{trendConfig?.[trend]?.text}</span>
          </div>
          <p className="text-sm text-muted-foreground">This Week</p>
        </div>
      </div>
      <div className="h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
            />
            <YAxis 
              domain={[0, 10]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="mood" radius={[4, 4, 0, 0]}>
              {weeklyData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getMoodColor(entry?.mood)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {weeklyData?.map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-lg mb-1">{day?.emoji}</div>
            <div className="text-xs text-muted-foreground">{day?.day}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyMoodTrends;