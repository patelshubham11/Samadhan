import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const CrisisSupportButton = ({ 
  onEmergencyCall = () => {}, 
  onCounselorChat = () => {},
  onCrisisResources = () => {} 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPulsing, setIsPulsing] = useState(true);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
    setIsPulsing(false);
  };

  const handleEmergencyCall = () => {
    onEmergencyCall();
    setIsExpanded(false);
  };

  const handleCounselorChat = () => {
    onCounselorChat();
    setIsExpanded(false);
  };

  const handleCrisisResources = () => {
    onCrisisResources();
    setIsExpanded(false);
  };

  return (
    <>
      {/* Desktop Crisis Support */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        {isExpanded && (
          <div className="absolute bottom-16 right-0 w-64 bg-card border border-border rounded-lg shadow-lg elevation-3 p-4 mb-2">
            <div className="space-y-3">
              <div className="text-center mb-4">
                <h3 className="font-semibold text-sm text-foreground mb-1">Crisis Support</h3>
                <p className="text-xs text-muted-foreground">Immediate help is available</p>
              </div>
              
              <Button
                variant="destructive"
                size="sm"
                fullWidth
                onClick={handleEmergencyCall}
                iconName="Phone"
                iconPosition="left"
                className="floating-interaction"
              >
                Emergency Helpline
              </Button>
              
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={handleCounselorChat}
                iconName="MessageSquare"
                iconPosition="left"
                className="floating-interaction"
              >
                Chat with Counselor
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={handleCrisisResources}
                iconName="BookOpen"
                iconPosition="left"
                className="floating-interaction"
              >
                Crisis Resources
              </Button>
            </div>
          </div>
        )}

        <Button
          variant="destructive"
          size="icon"
          onClick={toggleExpanded}
          className={`w-14 h-14 rounded-full shadow-lg elevation-3 floating-interaction ${
            isPulsing ? 'animate-pulse' : ''
          }`}
        >
          <Icon name={isExpanded ? "X" : "Shield"} size={24} />
        </Button>
      </div>

      {/* Mobile Crisis Support */}
      <div className="md:hidden fixed bottom-20 right-4 z-50">
        {isExpanded && (
          <div className="absolute bottom-16 right-0 w-72 bg-card border border-border rounded-2xl shadow-lg elevation-3 p-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Shield" size={24} color="var(--color-error)" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Crisis Support</h3>
              <p className="text-sm text-muted-foreground">You're not alone. Help is available 24/7</p>
            </div>
            
            <div className="space-y-3">
              <Button
                variant="destructive"
                size="lg"
                fullWidth
                onClick={handleEmergencyCall}
                iconName="Phone"
                iconPosition="left"
              >
                Call Emergency Line
              </Button>
              
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleCounselorChat}
                iconName="MessageSquare"
                iconPosition="left"
              >
                Chat Now
              </Button>
              
              <Button
                variant="outline"
                size="default"
                fullWidth
                onClick={handleCrisisResources}
                iconName="BookOpen"
                iconPosition="left"
              >
                View Resources
              </Button>
            </div>
          </div>
        )}

        <Button
          variant="destructive"
          size="icon"
          onClick={toggleExpanded}
          className={`w-16 h-16 rounded-full shadow-lg elevation-3 ${
            isPulsing ? 'animate-pulse' : ''
          }`}
        >
          <Icon name={isExpanded ? "X" : "Shield"} size={28} />
        </Button>
      </div>
    </>
  );
};

export default CrisisSupportButton;