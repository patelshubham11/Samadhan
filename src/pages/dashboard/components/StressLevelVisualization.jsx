import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StressLevelVisualization = ({ onViewDetails = () => {} }) => {
  const [currentStress, setCurrentStress] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Mock stress data for the past 7 days
  const stressData = [
    { day: 'Mon', level: 3, time: '09:00' },
    { day: 'Tue', level: 5, time: '10:30' },
    { day: 'Wed', level: 2, time: '11:15' },
    { day: 'Thu', level: 7, time: '14:20' },
    { day: 'Fri', level: 4, time: '16:45' },
    { day: 'Sat', level: 2, time: '12:30' },
    { day: 'Sun', level: 3, time: '15:10' }
  ];

  const todayStress = {
    level: 3,
    status: 'Low',
    color: 'text-success',
    bgColor: 'bg-success/10',
    icon: 'Smile',
    recommendation: 'Great job maintaining low stress levels!'
  };

  const getStressConfig = (level) => {
    if (level >= 7) return { status: 'High', color: 'text-error', bgColor: 'bg-error/10', icon: 'AlertTriangle' };
    if (level >= 5) return { status: 'Moderate', color: 'text-warning', bgColor: 'bg-warning/10', icon: 'AlertCircle' };
    if (level >= 3) return { status: 'Low', color: 'text-success', bgColor: 'bg-success/10', icon: 'Smile' };
    return { status: 'Very Low', color: 'text-primary', bgColor: 'bg-primary/10', icon: 'Heart' };
  };

  useEffect(() => {
    setCurrentStress(todayStress);
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      const config = getStressConfig(data?.level);
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className={`text-sm ${config?.color}`}>
            Stress: {data?.level}/10 ({config?.status})
          </p>
          <p className="text-xs text-muted-foreground">Last updated: {data?.time}</p>
        </div>
      );
    }
    return null;
  };

  if (!currentStress) return null;

  return (
    <div className="breathing-card bg-gradient-to-br from-secondary/5 to-primary/5 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Stress Level</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewDetails}
          iconName="TrendingUp"
          iconSize={16}
          className="floating-interaction"
        >
          Details
        </Button>
      </div>
      <div className="flex items-center space-x-4 mb-6">
        <div className={`w-12 h-12 ${currentStress?.bgColor} rounded-full flex items-center justify-center transform transition-all duration-500 ${isAnimating ? 'scale-110' : 'scale-100'}`}>
          <Icon name={currentStress?.icon} size={24} className={currentStress?.color} />
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-2xl font-bold text-foreground">{currentStress?.level}</span>
            <span className="text-sm text-muted-foreground">/10</span>
          </div>
          <p className={`text-sm font-medium ${currentStress?.color}`}>{currentStress?.status} Stress</p>
        </div>
      </div>
      <div className="h-32 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={stressData}>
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
            <Line 
              type="monotone" 
              dataKey="level" 
              stroke="var(--color-secondary)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-secondary)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className={`${currentStress?.bgColor} rounded-lg p-3`}>
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={16} className={currentStress?.color} />
          <p className="text-sm text-foreground">{currentStress?.recommendation}</p>
        </div>
      </div>
    </div>
  );
};

export default StressLevelVisualization;