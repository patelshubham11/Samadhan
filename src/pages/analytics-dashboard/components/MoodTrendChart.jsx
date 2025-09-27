import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

import Button from '../../../components/ui/Button';

const MoodTrendChart = ({ data, timeRange, onTimeRangeChange }) => {
  const [chartType, setChartType] = useState('line');

  const moodData = [
    { date: '2025-09-19', mood: 7, productivity: 8, sleep: 6, stress: 4, day: 'Thu' },
    { date: '2025-09-20', mood: 6, productivity: 7, sleep: 7, stress: 5, day: 'Fri' },
    { date: '2025-09-21', mood: 8, productivity: 9, sleep: 8, stress: 3, day: 'Sat' },
    { date: '2025-09-22', mood: 9, productivity: 8, sleep: 9, stress: 2, day: 'Sun' },
    { date: '2025-09-23', mood: 5, productivity: 6, sleep: 5, stress: 7, day: 'Mon' },
    { date: '2025-09-24', mood: 7, productivity: 8, sleep: 7, stress: 4, day: 'Tue' },
    { date: '2025-09-25', mood: 8, productivity: 9, sleep: 8, stress: 3, day: 'Wed' },
    { date: '2025-09-26', mood: 7, productivity: 7, sleep: 6, stress: 5, day: 'Today' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg elevation-2">
          <p className="font-semibold text-foreground mb-2">{payload?.[0]?.payload?.day}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-sm text-muted-foreground capitalize">{entry?.dataKey}:</span>
              <span className="text-sm font-medium text-foreground">{entry?.value}/10</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Mood Trends</h3>
          <p className="text-sm text-muted-foreground">Track your emotional patterns over time</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <div className="flex items-center bg-muted rounded-lg p-1">
            {['week', 'month', '3months']?.map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? "default" : "ghost"}
                size="xs"
                onClick={() => onTimeRangeChange(range)}
                className="text-xs"
              >
                {range === '3months' ? '3M' : range === 'month' ? '1M' : '7D'}
              </Button>
            ))}
          </div>
          
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={chartType === 'line' ? "default" : "ghost"}
              size="xs"
              onClick={() => setChartType('line')}
              iconName="TrendingUp"
              iconSize={14}
            />
            <Button
              variant={chartType === 'area' ? "default" : "ghost"}
              size="xs"
              onClick={() => setChartType('area')}
              iconName="BarChart3"
              iconSize={14}
            />
          </div>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={moodData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[0, 10]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="mood" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="productivity" 
                stroke="var(--color-secondary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="sleep" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 3 }}
              />
            </LineChart>
          ) : (
            <AreaChart data={moodData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[0, 10]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="mood" 
                stackId="1"
                stroke="var(--color-primary)" 
                fill="var(--color-primary)"
                fillOpacity={0.3}
              />
              <Area 
                type="monotone" 
                dataKey="productivity" 
                stackId="2"
                stroke="var(--color-secondary)" 
                fill="var(--color-secondary)"
                fillOpacity={0.3}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full" />
          <span className="text-sm text-muted-foreground">Mood</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-secondary rounded-full" />
          <span className="text-sm text-muted-foreground">Productivity</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-success rounded-full" />
          <span className="text-sm text-muted-foreground">Sleep Quality</span>
        </div>
      </div>
    </div>
  );
};

export default MoodTrendChart;