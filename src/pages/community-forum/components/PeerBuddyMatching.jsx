import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PeerBuddyMatching = ({ isVisible, onClose, onConnect }) => {
  const [selectedBuddy, setSelectedBuddy] = useState(null);

  const suggestedBuddies = [
    {
      id: 1,
      name: "Sarah M.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      compatibility: 92,
      sharedInterests: ["anxiety-support", "study-tips", "mindfulness"],
      bio: "Psychology major dealing with exam anxiety. Love meditation and helping others.",
      onlineStatus: "online",
      responseRate: "Usually responds within 2 hours",
      mutualConnections: 3,
      badges: ["Supportive", "Active Helper"]
    },
    {
      id: 2,
      name: "Alex K.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      compatibility: 88,
      sharedInterests: ["academic-stress", "time-management", "peer-support"],
      bio: "Engineering student who overcame social anxiety. Happy to share experiences.",
      onlineStatus: "away",
      responseRate: "Usually responds within 4 hours",
      mutualConnections: 1,
      badges: ["Good Listener", "Experienced"]
    },
    {
      id: 3,
      name: "Maya P.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      compatibility: 85,
      sharedInterests: ["wellness-tools", "study-groups", "motivation"],
      bio: "Pre-med student passionate about mental health advocacy and peer support.",
      onlineStatus: "online",
      responseRate: "Usually responds within 1 hour",
      mutualConnections: 5,
      badges: ["Motivational", "Reliable"]
    }
  ];

  const handleConnect = (buddy) => {
    onConnect(buddy);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-card rounded-lg border border-border shadow-lg elevation-3 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
              <Icon name="Users" size={20} className="text-secondary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Find Your Peer Buddy</h2>
              <p className="text-sm text-muted-foreground">Connect with someone who understands your journey</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Matching Algorithm Info */}
        <div className="p-6 bg-muted/30 border-b border-border">
          <div className="flex items-center space-x-3 mb-3">
            <Icon name="Sparkles" size={18} className="text-accent" />
            <h3 className="font-medium text-foreground">Smart Matching</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Our algorithm matches you based on shared experiences, interests, and support preferences. 
            All connections are voluntary and you can disconnect at any time.
          </p>
        </div>

        {/* Buddy Suggestions */}
        <div className="p-6">
          <div className="grid gap-6">
            {suggestedBuddies?.map((buddy) => (
              <div key={buddy?.id} className="bg-background rounded-lg border border-border p-6 breathing-card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={buddy?.avatar}
                        alt={buddy?.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-background ${
                        buddy?.onlineStatus === 'online' ? 'bg-success' : 'bg-warning'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-foreground">{buddy?.name}</h3>
                        <div className="flex items-center space-x-1">
                          <Icon name="Heart" size={14} className="text-primary" />
                          <span className="text-sm font-medium text-primary">{buddy?.compatibility}% match</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{buddy?.bio}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>{buddy?.responseRate}</span>
                        <span>• {buddy?.mutualConnections} mutual connections</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                      buddy?.onlineStatus === 'online' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        buddy?.onlineStatus === 'online' ? 'bg-success' : 'bg-warning'
                      }`} />
                      <span className="capitalize">{buddy?.onlineStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Shared Interests */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-foreground mb-2">Shared Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {buddy?.sharedInterests?.map((interest, index) => (
                      <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-foreground mb-2">Community Recognition</h4>
                  <div className="flex flex-wrap gap-2">
                    {buddy?.badges?.map((badge, index) => (
                      <span key={index} className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                        ⭐ {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MessageCircle"
                      iconSize={16}
                      className="text-muted-foreground hover:text-primary"
                    >
                      View Profile
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="UserPlus"
                      iconSize={16}
                      className="text-muted-foreground hover:text-secondary"
                    >
                      Send Request
                    </Button>
                  </div>
                  
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleConnect(buddy)}
                    iconName="Heart"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Connect Now
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* More Options */}
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              iconName="RefreshCw"
              iconPosition="left"
              iconSize={16}
            >
              Show More Matches
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-muted/30 border-t border-border">
          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
            <Icon name="Shield" size={16} className="text-primary" />
            <span>All connections are private and secure. You can block or report users at any time.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeerBuddyMatching;