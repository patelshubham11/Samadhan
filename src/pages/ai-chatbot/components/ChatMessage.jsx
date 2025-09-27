import React from 'react';
import Icon from '../../../components/AppIcon';

const ChatMessage = ({ message, isUser, timestamp, isTyping = false, stressLevel = 'normal' }) => {
  const getMessageStyle = () => {
    if (isUser) {
      return 'bg-primary text-primary-foreground ml-12';
    }
    
    switch (stressLevel) {
      case 'high':
        return 'bg-gradient-to-r from-error/10 to-warning/10 text-foreground mr-12 border border-error/20';
      case 'moderate':
        return 'bg-gradient-to-r from-warning/10 to-accent/10 text-foreground mr-12 border border-warning/20';
      default:
        return 'bg-gradient-to-r from-secondary/10 to-primary/10 text-foreground mr-12 border border-secondary/20';
    }
  };

  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className="max-w-xs lg:max-w-md">
        {!isUser && (
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mr-2">
              <Icon name="Bot" size={16} color="white" />
            </div>
            <span className="text-sm font-medium text-foreground">MindCare AI</span>
          </div>
        )}
        
        <div className={`rounded-2xl px-4 py-3 ${getMessageStyle()} floating-interaction`}>
          {isTyping ? (
            <div className="flex items-center space-x-1">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-sm opacity-70 ml-2">AI is thinking...</span>
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
          )}
        </div>
        
        {!isTyping && (
          <div className={`flex items-center mt-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <span className="text-xs text-muted-foreground">{formatTime(timestamp)}</span>
            {isUser && (
              <Icon name="Check" size={12} className="text-success ml-1" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;