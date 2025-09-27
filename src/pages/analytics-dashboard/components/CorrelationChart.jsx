import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CorrelationChart = () => {
  const [selectedCorrelation, setSelectedCorrelation] = useState('mood-productivity');

  const correlationData = {
    'mood-productivity': [
      { x: 3, y: 4, size: 60, day: 'Mon', color: '#EF4444' },
      { x: 5, y: 6, size: 80, day: 'Tue', color: '#F59E0B' },
      { x: 7, y: 8, size: 100, day: 'Wed', color: '#10B981' },
      { x: 6, y: 7, size: 90, day: 'Thu', color: '#06B6D4' },
      { x: 8, y: 9, size: 110, day: 'Fri', color: '#10B981' },
      { x: 9, y: 8, size: 120, day: 'Sat', color: '#10B981' },
      { x: 7, y: 7, size: 95, day: 'Sun', color: '#06B6D4' }
    ],
    'mood-sleep': [
      { x: 3, y: 5, size: 70, day: 'Mon', color: '#EF4444' },
      { x: 5, y: 6, size: 85, day: 'Tue', color: '#F59E0B' },
      { x: 7, y: 8, size: 105, day: 'Wed', color: '#10B981' },
      { x: 6, y: 7, size: 90, day: 'Thu', color: '#06B6D4' },
      { x: 8, y: 9, size: 115, day: 'Fri', color: '#10B981' },
      { x: 9, y: 9, size: 125, day: 'Sat', color: '#10B981' },
      { x: 7, y: 6, size: 88, day: 'Sun', color: '#06B6D4' }
    ],
    'stress-performance': [
      { x: 8, y: 4, size: 90, day: 'Mon', color: '#EF4444' },
      { x: 6, y: 6, size: 85, day: 'Tue', color: '#F59E0B' },
      { x: 3, y: 8, size: 110, day: 'Wed', color: '#10B981' },
      { x: 5, y: 7, size: 95, day: 'Thu', color: '#06B6D4' },
      { x: 2, y: 9, size: 120, day: 'Fri', color: '#10B981' },
      { x: 2, y: 8, size: 115, day: 'Sat', color: '#10B981' },
      { x: 4, y: 7, size: 100, day: 'Sun', color: '#06B6D4' }
    ]
  };

  const correlationOptions = [
    { key: 'mood-productivity', label: 'Mood vs Productivity', xLabel: 'Mood Score', yLabel: 'Productivity Score' },
    { key: 'mood-sleep', label: 'Mood vs Sleep', xLabel: 'Mood Score', yLabel: 'Sleep Quality' },
    { key: 'stress-performance', label: 'Stress vs Performance', xLabel: 'Stress Level', yLabel: 'Academic Performance' }
  ];

  const currentOption = correlationOptions?.find(opt => opt?.key === selectedCorrelation);
  const currentData = correlationData?.[selectedCorrelation];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg elevation-2">
          <p className="font-semibold text-foreground mb-2">{data?.day}</p>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{currentOption?.xLabel}:</span>
              <span className="text-sm font-medium text-foreground">{data?.x}/10</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">{currentOption?.yLabel}:</span>
              <span className="text-sm font-medium text-foreground">{data?.y}/10</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const getCorrelationStrength = () => {
    const correlation = selectedCorrelation === 'stress-performance' ? -0.78 : 0.82;
    const strength = Math.abs(correlation);
    
    if (strength >= 0.8) return { level: 'Strong', color: 'text-success' };
    if (strength >= 0.6) return { level: 'Moderate', color: 'text-warning' };
    return { level: 'Weak', color: 'text-error' };
  };

  const correlationStrength = getCorrelationStrength();

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Correlation Analysis</h3>
          <p className="text-sm text-muted-foreground">Discover patterns between different wellness factors</p>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-4 lg:mt-0">
          {correlationOptions?.map((option) => (
            <Button
              key={option?.key}
              variant={selectedCorrelation === option?.key ? "default" : "outline"}
              size="xs"
              onClick={() => setSelectedCorrelation(option?.key)}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="mb-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Correlation Strength:</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-semibold ${correlationStrength?.color}`}>
              {correlationStrength?.level}
            </span>
            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  correlationStrength?.level === 'Strong' ? 'bg-success' :
                  correlationStrength?.level === 'Moderate' ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${Math.abs(selectedCorrelation === 'stress-performance' ? -0.78 : 0.82) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              type="number" 
              dataKey="x" 
              domain={[0, 10]}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              label={{ value: currentOption?.xLabel, position: 'insideBottom', offset: -10 }}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              domain={[0, 10]}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              label={{ value: currentOption?.yLabel, angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter data={currentData} fill="var(--color-primary)">
              {currentData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="space-y-1">
            <div className="w-4 h-4 bg-success rounded-full mx-auto" />
            <span className="text-xs text-muted-foreground">Excellent (8-10)</span>
          </div>
          <div className="space-y-1">
            <div className="w-4 h-4 bg-secondary rounded-full mx-auto" />
            <span className="text-xs text-muted-foreground">Good (6-7)</span>
          </div>
          <div className="space-y-1">
            <div className="w-4 h-4 bg-warning rounded-full mx-auto" />
            <span className="text-xs text-muted-foreground">Fair (4-5)</span>
          </div>
          <div className="space-y-1">
            <div className="w-4 h-4 bg-error rounded-full mx-auto" />
            <span className="text-xs text-muted-foreground">Poor (1-3)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorrelationChart;