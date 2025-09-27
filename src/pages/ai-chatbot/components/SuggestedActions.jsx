import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuggestedActions = ({ stressLevel = 'normal', onActionSelect }) => {
  const navigate = useNavigate();

  const getActionsByStressLevel = () => {
    switch (stressLevel) {
      case 'high':
        return [
          {
            id: 1,
            title: 'Breathing Exercise',
            description: 'Immediate stress relief',
            icon: 'Wind',
            color: 'text-success',
            bgColor: 'bg-success/10',
            action: () => navigate('/wellness-tools'),
            urgent: true
          },
          {
            id: 2,
            title: 'Crisis Support',
            description: 'Talk to a counselor',
            icon: 'Phone',
            color: 'text-error',
            bgColor: 'bg-error/10',
            action: () => onActionSelect('crisis-support'),
            urgent: true
          },
          {
            id: 3,
            title: 'Guided Meditation',
            description: '5-minute calm session',
            icon: 'Brain',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            action: () => navigate('/wellness-tools')
          }
        ];
      
      case 'moderate':
        return [
          {
            id: 1,
            title: 'Relaxation Tools',
            description: 'Quick stress relief',
            icon: 'Sparkles',
            color: 'text-secondary',
            bgColor: 'bg-secondary/10',
            action: () => navigate('/wellness-tools')
          },
          {
            id: 2,
            title: 'Mood Tracking',
            description: 'Log your feelings',
            icon: 'Heart',
            color: 'text-accent',
            bgColor: 'bg-accent/10',
            action: () => navigate('/mood-tracking')
          },
          {
            id: 3,
            title: 'Study Tips',
            description: 'Academic support',
            icon: 'BookOpen',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            action: () => onActionSelect('study-tips')
          }
        ];
      
      default:
        return [
          {
            id: 1,
            title: 'Daily Check-in',
            description: 'Track your mood',
            icon: 'Calendar',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            action: () => navigate('/mood-tracking')
          },
          {
            id: 2,
            title: 'Wellness Tools',
            description: 'Explore resources',
            icon: 'Sparkles',
            color: 'text-secondary',
            bgColor: 'bg-secondary/10',
            action: () => navigate('/wellness-tools')
          },
          {
            id: 3,
            title: 'Community',
            description: 'Connect with peers',
            icon: 'Users',
            color: 'text-accent',
            bgColor: 'bg-accent/10',
            action: () => navigate('/community-forum')
          }
        ];
    }
  };

  const actions = getActionsByStressLevel();

  return (
    <div className="p-4 border-t border-border bg-muted/20">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-foreground mb-1">
          Suggested Actions
        </h3>
        <p className="text-xs text-muted-foreground">
          Based on our conversation, here are some helpful resources
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions?.map((action) => (
          <div
            key={action?.id}
            className={`relative p-3 ${action?.bgColor} rounded-lg border border-current/20 cursor-pointer floating-interaction group`}
            onClick={action?.action}
          >
            {action?.urgent && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse" />
            )}
            
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 ${action?.bgColor} rounded-lg flex items-center justify-center border border-current/20`}>
                <Icon name={action?.icon} size={16} className={action?.color} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium text-sm ${action?.color} group-hover:opacity-80 transition-opacity`}>
                  {action?.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {action?.description}
                </p>
              </div>
              
              <Icon name="ArrowRight" size={14} className={`${action?.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
          </div>
        ))}
      </div>
      {stressLevel === 'high' && (
        <div className="mt-4 p-3 bg-error/5 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Shield" size={16} className="text-error" />
            <span className="text-sm font-medium text-error">Crisis Resources</span>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            If you're in immediate danger, please contact emergency services or a crisis hotline.
          </p>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onActionSelect('emergency-resources')}
            iconName="Phone"
            iconPosition="left"
            iconSize={14}
            className="w-full"
          >
            Emergency Resources
          </Button>
        </div>
      )}
    </div>
  );
};

export default SuggestedActions;