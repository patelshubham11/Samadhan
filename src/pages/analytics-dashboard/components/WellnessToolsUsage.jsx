import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WellnessToolsUsage = () => {
  const [viewType, setViewType] = useState('bar');

  const usageData = [
    { tool: 'Breathing Exercises', sessions: 45, minutes: 180, improvement: 85, color: '#4F46E5' },
    { tool: 'Meditation', sessions: 32, minutes: 240, improvement: 92, color: '#06B6D4' },
    { tool: 'Music Therapy', sessions: 28, minutes: 210, improvement: 78, color: '#10B981' },
    { tool: 'Journaling', sessions: 22, minutes: 165, improvement: 73, color: '#F59E0B' },
    { tool: 'Progressive Relaxation', sessions: 18, minutes: 135, improvement: 88, color: '#8B5CF6' },
    { tool: 'Mindfulness', sessions: 15, minutes: 120, improvement: 81, color: '#EF4444' }
  ];

  const favoriteActivities = [
    { activity: 'Deep Breathing', frequency: 35, icon: 'Wind' },
    { activity: '5-Min Meditation', frequency: 28, icon: 'Brain' },
    { activity: 'Nature Sounds', frequency: 22, icon: 'Volume2' },
    { activity: 'Gratitude Journal', frequency: 18, icon: 'Heart' },
    { activity: 'Body Scan', frequency: 15, icon: 'User' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg elevation-2">
          <p className="font-semibold text-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Sessions:</span>
              <span className="text-sm font-medium text-foreground">{data?.sessions}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Minutes:</span>
              <span className="text-sm font-medium text-foreground">{data?.minutes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Improvement:</span>
              <span className="text-sm font-medium text-success">{data?.improvement}%</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg elevation-2">
          <p className="font-semibold text-foreground mb-1">{data?.payload?.tool}</p>
          <p className="text-sm text-muted-foreground">{data?.payload?.sessions} sessions ({data?.payload?.minutes} min)</p>
        </div>
      );
    }
    return null;
  };

  const totalSessions = usageData?.reduce((sum, item) => sum + item?.sessions, 0);
  const totalMinutes = usageData?.reduce((sum, item) => sum + item?.minutes, 0);
  const averageImprovement = Math.round(usageData?.reduce((sum, item) => sum + item?.improvement, 0) / usageData?.length);

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Wellness Tools Usage</h3>
          <p className="text-sm text-muted-foreground">Track your engagement with wellness activities</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={viewType === 'bar' ? "default" : "ghost"}
              size="xs"
              onClick={() => setViewType('bar')}
              iconName="BarChart3"
              iconSize={14}
            />
            <Button
              variant={viewType === 'pie' ? "default" : "ghost"}
              size="xs"
              onClick={() => setViewType('pie')}
              iconName="PieChart"
              iconSize={14}
            />
          </div>
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/20">
          <div className="text-2xl font-bold text-primary">{totalSessions}</div>
          <div className="text-xs text-muted-foreground">Total Sessions</div>
        </div>
        <div className="text-center p-4 bg-secondary/5 rounded-lg border border-secondary/20">
          <div className="text-2xl font-bold text-secondary">{Math.round(totalMinutes / 60)}h</div>
          <div className="text-xs text-muted-foreground">Time Invested</div>
        </div>
        <div className="text-center p-4 bg-success/5 rounded-lg border border-success/20">
          <div className="text-2xl font-bold text-success">{averageImprovement}%</div>
          <div className="text-xs text-muted-foreground">Avg Improvement</div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Usage Chart */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Activity" size={16} className="mr-2 text-primary" />
            Usage Statistics
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {viewType === 'bar' ? (
                <BarChart data={usageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="tool" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={10}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="sessions" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <PieChart>
                  <Pie
                    data={usageData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="sessions"
                    label={({ tool, sessions }) => `${tool?.split(' ')?.[0]} (${sessions})`}
                    labelLine={false}
                    fontSize={10}
                  >
                    {usageData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Favorite Activities */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Star" size={16} className="mr-2 text-accent" />
            Favorite Activities
          </h4>
          <div className="space-y-3">
            {favoriteActivities?.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg floating-interaction">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name={activity?.icon} size={16} className="text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{activity?.activity}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-foreground">{activity?.frequency}</div>
                    <div className="text-xs text-muted-foreground">times</div>
                  </div>
                  <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-500"
                      style={{ width: `${(activity?.frequency / 35) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Improvement Correlation */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="font-semibold text-foreground mb-4 flex items-center">
          <Icon name="TrendingUp" size={16} className="mr-2 text-success" />
          Improvement Correlation
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {usageData?.slice(0, 3)?.map((tool, index) => (
            <div key={index} className="p-3 bg-muted/30 rounded-lg text-center">
              <div className="text-sm font-medium text-foreground mb-1">{tool?.tool}</div>
              <div className={`text-lg font-bold mb-1 ${
                tool?.improvement >= 85 ? 'text-success' :
                tool?.improvement >= 75 ? 'text-warning' : 'text-error'
              }`}>
                {tool?.improvement}%
              </div>
              <div className="text-xs text-muted-foreground">improvement</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WellnessToolsUsage;