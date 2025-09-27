import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AIAvatar = ({ mood = 'neutral', isThinking = false, stressLevel = 'normal' }) => {
  const [currentExpression, setCurrentExpression] = useState('neutral');
  const [isAnimating, setIsAnimating] = useState(false);

  const getAvatarConfig = () => {
    switch (currentExpression) {
      case 'happy':
        return {
          bgColor: 'bg-gradient-to-br from-success to-secondary',
          icon: 'Smile',
          pulseColor: 'bg-success/20'
        };
      case 'concerned':
        return {
          bgColor: 'bg-gradient-to-br from-warning to-accent',
          icon: 'Frown',
          pulseColor: 'bg-warning/20'
        };
      case 'supportive':
        return {
          bgColor: 'bg-gradient-to-br from-primary to-secondary',
          icon: 'Heart',
          pulseColor: 'bg-primary/20'
        };
      case 'thinking':
        return {
          bgColor: 'bg-gradient-to-br from-muted-foreground to-foreground',
          icon: 'Brain',
          pulseColor: 'bg-muted-foreground/20'
        };
      default:
        return {
          bgColor: 'bg-gradient-to-br from-primary to-secondary',
          icon: 'Bot',
          pulseColor: 'bg-primary/20'
        };
    }
  };

  const config = getAvatarConfig();

  useEffect(() => {
    if (isThinking) {
      setCurrentExpression('thinking');
    } else {
      // Determine expression based on stress level and mood
      if (stressLevel === 'high') {
        setCurrentExpression('concerned');
      } else if (mood === 'positive') {
        setCurrentExpression('happy');
      } else if (mood === 'supportive') {
        setCurrentExpression('supportive');
      } else {
        setCurrentExpression('neutral');
      }
    }

    // Trigger animation
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [mood, isThinking, stressLevel]);

  return (
    <div className="flex flex-col items-center space-y-2 p-4">
      <div className="relative">
        {/* Pulse rings for thinking state */}
        {isThinking && (
          <>
            <div className={`absolute inset-0 ${config?.pulseColor} rounded-full animate-ping`} />
            <div className={`absolute inset-0 ${config?.pulseColor} rounded-full animate-ping`} style={{ animationDelay: '0.5s' }} />
          </>
        )}
        
        {/* Main avatar */}
        <div className={`relative w-16 h-16 ${config?.bgColor} rounded-full flex items-center justify-center shadow-lg elevation-2 transition-all duration-300 ${
          isAnimating ? 'scale-110' : 'scale-100'
        } ${isThinking ? 'animate-pulse' : ''}`}>
          <Icon name={config?.icon} size={24} color="white" />
          
          {/* Status indicator */}
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </div>
      {/* Status text */}
      <div className="text-center">
        <p className="text-xs font-medium text-foreground">MindCare AI</p>
        <p className="text-xs text-muted-foreground">
          {isThinking ? 'Thinking...' : 'Online'}
        </p>
      </div>
      {/* Mood indicator */}
      {!isThinking && (
        <div className="flex items-center space-x-1">
          <div className={`w-2 h-2 rounded-full ${
            stressLevel === 'high' ? 'bg-error' :
            stressLevel === 'moderate'? 'bg-warning' : 'bg-success'
          }`} />
          <span className="text-xs text-muted-foreground capitalize">
            {stressLevel === 'normal' ? 'Calm mode' : `${stressLevel} stress detected`}
          </span>
        </div>
      )}
    </div>
  );
};

export default AIAvatar;