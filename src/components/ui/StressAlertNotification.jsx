import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const StressAlertNotification = ({ 
  isVisible = false, 
  stressLevel = 'moderate', 
  onDismiss = () => {}, 
  onGetSupport = () => {} 
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
    }
  }, [isVisible]);

  const getStressConfig = () => {
    switch (stressLevel) {
      case 'high':
        return {
          bgColor: 'bg-error',
          textColor: 'text-error-foreground',
          icon: 'AlertTriangle',
          title: 'High Stress Detected',
          message: 'Your stress levels seem elevated. Consider taking a break.',
          actionText: 'Get Immediate Support'
        };
      case 'moderate':
        return {
          bgColor: 'bg-warning',
          textColor: 'text-warning-foreground',
          icon: 'AlertCircle',
          title: 'Stress Alert',
          message: 'We noticed some stress indicators. Take a moment for yourself.',
          actionText: 'Try Wellness Tools'
        };
      default:
        return {
          bgColor: 'bg-primary',
          textColor: 'text-primary-foreground',
          icon: 'Info',
          title: 'Wellness Check',
          message: 'How are you feeling today?',
          actionText: 'Check In'
        };
    }
  };

  const config = getStressConfig();

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Notification */}
      <div className="hidden md:block fixed top-20 right-4 z-50">
        <div 
          className={`${config?.bgColor} ${config?.textColor} rounded-lg shadow-lg elevation-3 p-4 max-w-sm transform transition-all duration-300 ease-therapeutic ${
            isAnimating ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              <Icon name={config?.icon} size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm mb-1">{config?.title}</h4>
              <p className="text-sm opacity-90 mb-3">{config?.message}</p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="secondary"
                  size="xs"
                  onClick={onGetSupport}
                  className="bg-white/20 hover:bg-white/30 text-current border-white/30"
                >
                  {config?.actionText}
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={onDismiss}
                  iconName="X"
                  iconSize={14}
                  className="text-current hover:bg-white/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Bottom Sheet */}
      <div className="md:hidden fixed inset-0 z-50 flex items-end">
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm"
          onClick={onDismiss}
        />
        <div 
          className={`relative w-full ${config?.bgColor} ${config?.textColor} rounded-t-2xl p-6 transform transition-all duration-300 ease-therapeutic ${
            isAnimating ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="flex items-center justify-center mb-2">
            <div className="w-12 h-1 bg-white/30 rounded-full" />
          </div>
          
          <div className="flex items-start space-x-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name={config?.icon} size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2">{config?.title}</h3>
              <p className="opacity-90 mb-4">{config?.message}</p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={onGetSupport}
              iconName="Heart"
              iconPosition="left"
              className="bg-white/20 hover:bg-white/30 text-current border-white/30"
            >
              {config?.actionText}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              fullWidth
              onClick={onDismiss}
              className="text-current hover:bg-white/10"
            >
              Not Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StressAlertNotification;