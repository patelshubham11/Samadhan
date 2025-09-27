import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InsightCards = () => {
  const [selectedInsight, setSelectedInsight] = useState(null);

  const insights = [
    {
      id: 1,
      type: 'pattern',
      title: 'Peak Performance Hours',
      description: 'Your mood and productivity are highest between 10 AM - 2 PM',
      recommendation: 'Schedule important tasks during these hours for optimal results',
      confidence: 92,
      icon: 'Clock',
      color: 'bg-primary',
      actionable: true,
      details: `Based on 30 days of data analysis, your mood scores average 8.2/10 and productivity peaks at 8.7/10 during late morning hours.\n\nThis pattern correlates with your natural circadian rhythm and caffeine intake timing.`,
      suggestions: [
        'Block calendar for deep work between 10 AM - 2 PM',
        'Schedule meetings and collaborative work in afternoon',
        'Use morning hours for creative and analytical tasks'
      ]
    },
    {
      id: 2,
      type: 'correlation',
      title: 'Sleep-Mood Connection',
      description: 'Getting 7+ hours of sleep improves your mood by 40%',
      recommendation: 'Maintain consistent sleep schedule for better emotional well-being',
      confidence: 88,
      icon: 'Moon',
      color: 'bg-secondary',
      actionable: true,
      details: `Strong correlation (r=0.78) between sleep duration and next-day mood scores.\n\nDays with 7+ hours sleep show mood scores of 7.8/10 vs 5.6/10 with less sleep.`,
      suggestions: [
        'Set consistent bedtime at 10:30 PM',
        'Create wind-down routine 1 hour before bed',
        'Limit screen time after 9 PM'
      ]
    },
    {
      id: 3,
      type: 'achievement',
      title: 'Stress Management Success',
      description: 'Your stress response time has improved by 60% this month',
      recommendation: 'Continue using breathing exercises as your primary coping strategy',
      confidence: 95,
      icon: 'TrendingDown',
      color: 'bg-success',
      actionable: false,
      details: `Significant improvement in stress detection response times:\n\nWeek 1: Average 8.5 minutes to respond\nWeek 4: Average 3.4 minutes to respond\n\nBreathing exercises show 85% effectiveness rate.`,
      suggestions: [
        'Maintain current breathing exercise routine',
        'Consider adding progressive muscle relaxation',
        'Share your success story in community forum'
      ]
    },
    {
      id: 4,
      type: 'warning',
      title: 'Weekend Wellness Dip',
      description: 'Your wellness activities drop by 45% on weekends',
      recommendation: 'Create a flexible weekend wellness routine to maintain consistency',
      confidence: 84,
      icon: 'AlertTriangle',
      color: 'bg-warning',
      actionable: true,
      details: `Weekend activity analysis shows significant drops:\n\nWeekdays: 4.2 activities per day\nWeekends: 2.3 activities per day\n\nThis affects Monday mood scores (6.1/10 vs 7.4/10 average).`,
      suggestions: [
        'Set weekend wellness reminders',
        'Plan one major wellness activity per weekend day',
        'Use social accountability with friends'
      ]
    },
    {
      id: 5,
      type: 'opportunity',
      title: 'Meditation Potential',
      description: 'Users with similar patterns see 25% better outcomes with daily meditation',
      recommendation: 'Try adding 10-minute daily meditation to your routine',
      confidence: 76,
      icon: 'Brain',
      color: 'bg-purple-500',
      actionable: true,
      details: `Comparative analysis with similar user profiles shows:\n\nCurrent mood stability: 72%\nWith daily meditation: 90% (projected)\n\nBest results seen with morning meditation sessions.`,
      suggestions: [
        'Start with 5-minute guided meditations',
        'Use morning slot (8-9 AM) for consistency',
        'Track progress with meditation streak counter'
      ]
    },
    {
      id: 6,
      title: 'Social Support Impact',
      description: 'Community interactions boost your mood scores by 15%',
      recommendation: 'Engage more actively in peer support discussions',
      confidence: 81,
      icon: 'Users',
      color: 'bg-accent',
      actionable: true,
      details: `Social engagement correlation analysis:\n\nDays with community interaction: 7.9/10 mood\nDays without interaction: 6.9/10 mood\n\nPeer support sessions show highest impact.`,
      suggestions: [
        'Participate in daily check-in threads',
        'Offer support to 2-3 peers weekly',
        'Join study group wellness challenges'
      ]
    }
  ];

  const getInsightTypeIcon = (type) => {
    const typeConfig = {
      pattern: 'TrendingUp',
      correlation: 'Link',
      achievement: 'Award',
      warning: 'AlertTriangle',
      opportunity: 'Lightbulb'
    };
    return typeConfig?.[type] || 'Info';
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 80) return 'text-primary';
    if (confidence >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">AI-Generated Insights</h3>
          <p className="text-sm text-muted-foreground">Personalized recommendations based on your data patterns</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-xs text-muted-foreground">Updated daily</span>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        {insights?.map((insight) => (
          <div
            key={insight?.id}
            className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer floating-interaction ${
              selectedInsight === insight?.id 
                ? 'border-primary bg-primary/5' :'border-border bg-muted/30 hover:border-primary/50'
            }`}
            onClick={() => setSelectedInsight(selectedInsight === insight?.id ? null : insight?.id)}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${insight?.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                <Icon name={insight?.icon} size={18} color="white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground text-sm">{insight?.title}</h4>
                  <div className="flex items-center space-x-1">
                    <Icon name={getInsightTypeIcon(insight?.type)} size={12} className="text-muted-foreground" />
                    <span className={`text-xs font-medium ${getConfidenceColor(insight?.confidence)}`}>
                      {insight?.confidence}%
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2">{insight?.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-primary font-medium">{insight?.recommendation}</span>
                  {insight?.actionable && (
                    <Icon name="ChevronRight" size={14} className={`transition-transform duration-200 ${
                      selectedInsight === insight?.id ? 'rotate-90' : ''
                    }`} />
                  )}
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedInsight === insight?.id && (
              <div className="mt-4 pt-4 border-t border-border space-y-4">
                <div>
                  <h5 className="font-medium text-foreground mb-2 flex items-center">
                    <Icon name="BarChart3" size={14} className="mr-2 text-primary" />
                    Detailed Analysis
                  </h5>
                  <p className="text-sm text-muted-foreground whitespace-pre-line">{insight?.details}</p>
                </div>
                
                {insight?.suggestions && (
                  <div>
                    <h5 className="font-medium text-foreground mb-2 flex items-center">
                      <Icon name="CheckCircle" size={14} className="mr-2 text-success" />
                      Action Steps
                    </h5>
                    <ul className="space-y-1">
                      {insight?.suggestions?.map((suggestion, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start">
                          <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {insight?.actionable && (
                  <div className="flex space-x-2 pt-2">
                    <Button variant="primary" size="xs" iconName="Plus" iconPosition="left">
                      Add to Goals
                    </Button>
                    <Button variant="outline" size="xs" iconName="Share" iconPosition="left">
                      Share Insight
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-3 sm:mb-0">
            <Icon name="Sparkles" size={16} className="text-accent" />
            <span className="text-sm text-muted-foreground">
              Insights are generated using machine learning analysis of your wellness patterns
            </span>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh Insights
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InsightCards;