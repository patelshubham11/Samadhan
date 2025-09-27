import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StressDetectionSummary = () => {
  const stressData = {
    totalAlerts: 23,
    weeklyAlerts: 8,
    averageStressLevel: 4.2,
    responseRate: 78,
    topTriggers: [
      { trigger: 'Exam Preparation', count: 12, percentage: 52 },
      { trigger: 'Assignment Deadlines', count: 7, percentage: 30 },
      { trigger: 'Social Situations', count: 3, percentage: 13 },
      { trigger: 'Sleep Deprivation', count: 1, percentage: 5 }
    ],
    responseEffectiveness: [
      { method: 'Breathing Exercises', usage: 15, effectiveness: 85 },
      { method: 'Meditation', usage: 8, effectiveness: 92 },
      { method: 'Music Therapy', usage: 12, effectiveness: 78 },
      { method: 'AI Chat Support', usage: 18, effectiveness: 73 }
    ]
  };

  const getStressLevelColor = (level) => {
    if (level <= 3) return 'text-success';
    if (level <= 6) return 'text-warning';
    return 'text-error';
  };

  const getStressLevelBg = (level) => {
    if (level <= 3) return 'bg-success/10';
    if (level <= 6) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Stress Detection Summary</h3>
          <p className="text-sm text-muted-foreground">AI-powered stress monitoring insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full animate-pulse ${
            stressData?.averageStressLevel <= 3 ? 'bg-success' :
            stressData?.averageStressLevel <= 6 ? 'bg-warning' : 'bg-error'
          }`} />
          <span className="text-sm text-muted-foreground">Live Monitoring</span>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="AlertTriangle" size={20} className="text-primary" />
          </div>
          <div className="text-2xl font-bold text-foreground">{stressData?.totalAlerts}</div>
          <div className="text-xs text-muted-foreground">Total Alerts</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="Calendar" size={20} className="text-secondary" />
          </div>
          <div className="text-2xl font-bold text-foreground">{stressData?.weeklyAlerts}</div>
          <div className="text-xs text-muted-foreground">This Week</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${getStressLevelBg(stressData?.averageStressLevel)}`}>
            <Icon name="Activity" size={20} className={getStressLevelColor(stressData?.averageStressLevel)} />
          </div>
          <div className={`text-2xl font-bold ${getStressLevelColor(stressData?.averageStressLevel)}`}>
            {stressData?.averageStressLevel}/10
          </div>
          <div className="text-xs text-muted-foreground">Avg Stress Level</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Icon name="CheckCircle" size={20} className="text-success" />
          </div>
          <div className="text-2xl font-bold text-foreground">{stressData?.responseRate}%</div>
          <div className="text-xs text-muted-foreground">Response Rate</div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Stress Triggers */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Target" size={16} className="mr-2 text-primary" />
            Top Stress Triggers
          </h4>
          <div className="space-y-3">
            {stressData?.topTriggers?.map((trigger, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{trigger?.trigger}</span>
                    <span className="text-xs text-muted-foreground">{trigger?.count} times</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${trigger?.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Response Effectiveness */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="TrendingUp" size={16} className="mr-2 text-success" />
            Response Effectiveness
          </h4>
          <div className="space-y-3">
            {stressData?.responseEffectiveness?.map((method, index) => (
              <div key={index} className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{method?.method}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">{method?.usage} uses</span>
                    <span className={`text-xs font-semibold ${
                      method?.effectiveness >= 80 ? 'text-success' :
                      method?.effectiveness >= 60 ? 'text-warning' : 'text-error'
                    }`}>
                      {method?.effectiveness}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      method?.effectiveness >= 80 ? 'bg-success' :
                      method?.effectiveness >= 60 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${method?.effectiveness}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between">
        <div className="flex items-center space-x-2 mb-3 sm:mb-0">
          <Icon name="Lightbulb" size={16} className="text-accent" />
          <span className="text-sm text-muted-foreground">
            Your stress levels are highest during exam periods. Consider scheduling more breaks.
          </span>
        </div>
        <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
          Adjust Alerts
        </Button>
      </div>
    </div>
  );
};

export default StressDetectionSummary;