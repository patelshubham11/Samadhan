import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCards = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  const quickActions = [
    {
      id: 'mood-log',
      title: 'Log Mood',
      description: 'Track how you\'re feeling',
      icon: 'Heart',
      color: 'text-error',
      bgColor: 'bg-error/10',
      gradient: 'from-error/10 to-error/5',
      route: '/mood-tracking'
    },
    {
      id: 'ai-chat',
      title: 'AI Support',
      description: 'Chat with your wellness assistant',
      icon: 'MessageCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      gradient: 'from-primary/10 to-primary/5',
      route: '/ai-chatbot'
    },
    {
      id: 'breathing',
      title: 'Breathing Exercise',
      description: 'Guided relaxation session',
      icon: 'Wind',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      gradient: 'from-secondary/10 to-secondary/5',
      route: '/wellness-tools'
    },
    {
      id: 'meditation',
      title: 'Meditation',
      description: 'Find your inner peace',
      icon: 'Sparkles',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      gradient: 'from-accent/10 to-accent/5',
      route: '/wellness-tools'
    }
  ];

  const handleCardClick = (route) => {
    navigate(route);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {quickActions?.map((action) => (
        <div
          key={action?.id}
          className={`breathing-card bg-gradient-to-br ${action?.gradient} border border-border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
            hoveredCard === action?.id ? 'transform scale-105' : ''
          }`}
          onMouseEnter={() => setHoveredCard(action?.id)}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleCardClick(action?.route)}
        >
          <div className="text-center">
            <div className={`w-12 h-12 ${action?.bgColor} rounded-full flex items-center justify-center mx-auto mb-3 transform transition-all duration-300 ${
              hoveredCard === action?.id ? 'scale-110 rotate-12' : ''
            }`}>
              <Icon name={action?.icon} size={24} className={action?.color} />
            </div>
            <h4 className="font-semibold text-foreground mb-1">{action?.title}</h4>
            <p className="text-sm text-muted-foreground mb-3">{action?.description}</p>
            <Button
              variant="ghost"
              size="sm"
              className={`floating-interaction ${action?.color} hover:${action?.bgColor}`}
            >
              Start Now
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickActionCards;