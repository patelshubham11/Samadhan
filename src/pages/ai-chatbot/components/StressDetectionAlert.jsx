import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StressDetectionAlert = ({ 
  stressLevel = 'normal', 
  onDismiss, 
  onGetHelp,
  isVisible = false 
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
    }
  }, [isVisible]);

  const getAlertConfig = () => {
    switch (stressLevel) {
      case 'high':
        return {
          bgColor: 'bg-gradient-to-r from-error/10 to-error/20',
          borderColor: 'border-error/30',
          textColor: 'text-error',
          icon: 'AlertTriangle',
          title: 'High Stress Detected',
          message: 'I notice you might be feeling overwhelmed. Let me help you with some immediate support techniques.',
          actionText: 'Get Immediate Help',
          dismissText: 'I\'m okay for now'
        };
      case 'moderate':
        return {
          bgColor: 'bg-gradient-to-r from-warning/10 to-warning/20',
          borderColor: 'border-warning/30',
          textColor: 'text-warning',
          icon: 'AlertCircle',
          title: 'Stress Alert',
          message: 'I\'m sensing some stress in our conversation. Would you like me to suggest some coping strategies?',
          actionText: 'Yes, help me',
          dismissText: 'Continue chatting'
        };
      default:
        return null;
    }
  };

  const config = getAlertConfig();

  if (!config || !isVisible) return null;

  return (
    <div className={`mx-4 mb-4 p-4 ${config?.bgColor} border ${config?.borderColor} rounded-lg transform transition-all duration-300 ${
      isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
    }`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          <div className={`w-8 h-8 ${config?.bgColor} rounded-full flex items-center justify-center border ${config?.borderColor}`}>
            <Icon name={config?.icon} size={16} className={config?.textColor} />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className={`font-semibold text-sm mb-1 ${config?.textColor}`}>
            {config?.title}
          </h4>
          <p className="text-sm text-foreground mb-3">
            {config?.message}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onGetHelp}
              iconName="Heart"
              iconPosition="left"
              iconSize={14}
              className={`floating-interaction ${config?.textColor} border-current hover:bg-current/10`}
            >
              {config?.actionText}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              className="text-muted-foreground hover:text-foreground"
            >
              {config?.dismissText}
            </Button>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          iconName="X"
          iconSize={14}
          className="flex-shrink-0 text-muted-foreground hover:text-foreground"
        />
      </div>
    </div>
  );
};

export default StressDetectionAlert;