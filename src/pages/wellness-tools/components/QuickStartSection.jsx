import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickStartSection = ({ onQuickStart }) => {
  const [favoriteTools, setFavoriteTools] = useState([]);

  const quickStartOptions = [
    {
      id: 'breathing-quick',
      title: "5-Min Breathing",
      description: "Quick stress relief",
      icon: "Wind",
      color: "from-blue-400 to-blue-600",
      duration: "5 min",
      type: "breathing",
      isFavorite: true
    },
    {
      id: 'meditation-quick',
      title: "Focus Meditation",
      description: "Enhance concentration",
      icon: "Brain",
      color: "from-purple-400 to-purple-600",
      duration: "10 min",
      type: "meditation",
      isFavorite: false
    },
    {
      id: 'music-quick',
      title: "Study Playlist",
      description: "Background focus music",
      icon: "Music",
      color: "from-green-400 to-green-600",
      duration: "60 min",
      type: "music",
      isFavorite: true
    },
    {
      id: 'whitenoise-quick',
      title: "White Noise",
      description: "Block distractions",
      icon: "Volume2",
      color: "from-gray-400 to-gray-600",
      duration: "∞",
      type: "whitenoise",
      isFavorite: false
    }
  ];

  const recommendations = [
    {
      id: 'rec-1',
      title: "Based on your mood",
      subtitle: "Feeling stressed? Try breathing exercises",
      tool: "breathing-quick",
      reason: "stress-relief",
      confidence: 85
    },
    {
      id: 'rec-2',
      title: "Study session detected",
      subtitle: "Focus music can improve concentration",
      tool: "music-quick",
      reason: "productivity",
      confidence: 92
    }
  ];

  const toggleFavorite = (toolId) => {
    setFavoriteTools(prev => 
      prev?.includes(toolId) 
        ? prev?.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const handleQuickStart = (tool) => {
    onQuickStart(tool);
  };

  return (
    <div className="space-y-6">
      {/* AI Recommendations */}
      <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-full flex items-center justify-center">
            <Icon name="Sparkles" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Recommendations</h3>
            <p className="text-sm text-muted-foreground">Personalized suggestions for you</p>
          </div>
        </div>

        <div className="space-y-3">
          {recommendations?.map((rec) => {
            const tool = quickStartOptions?.find(t => t?.id === rec?.tool);
            return (
              <div
                key={rec?.id}
                className="breathing-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 bg-gradient-to-br ${tool?.color} rounded-lg flex items-center justify-center`}>
                      <Icon name={tool?.icon} size={16} color="white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{rec?.title}</h4>
                      <p className="text-sm text-muted-foreground">{rec?.subtitle}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="text-xs text-muted-foreground">{rec?.confidence}% match</span>
                        </div>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{tool?.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleQuickStart(tool)}
                    iconName="Play"
                    iconPosition="left"
                    className="floating-interaction"
                  >
                    Start Now
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Quick Start Grid */}
      <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Quick Start</h3>
            <p className="text-sm text-muted-foreground">Jump into your wellness routine</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            iconPosition="left"
            className="floating-interaction"
          >
            Customize
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickStartOptions?.map((tool) => (
            <div
              key={tool?.id}
              className="breathing-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-sm transition-all duration-300 cursor-pointer group"
              onClick={() => handleQuickStart(tool)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${tool?.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <Icon name={tool?.icon} size={24} color="white" />
                </div>
                <button
                  onClick={(e) => {
                    e?.stopPropagation();
                    toggleFavorite(tool?.id);
                  }}
                  className="floating-interaction p-1"
                >
                  <Icon 
                    name={tool?.isFavorite || favoriteTools?.includes(tool?.id) ? "Heart" : "Heart"} 
                    size={16} 
                    className={tool?.isFavorite || favoriteTools?.includes(tool?.id) ? "text-error" : "text-muted-foreground"} 
                  />
                </button>
              </div>
              
              <h4 className="font-semibold text-foreground mb-1">{tool?.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">{tool?.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Icon name="Clock" size={12} />
                  <span>{tool?.duration}</span>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Icon name="ArrowRight" size={16} className="text-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Usage Statistics */}
      <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Today's Progress</h3>
            <p className="text-sm text-muted-foreground">Your wellness activity summary</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">3</div>
            <div className="text-xs text-muted-foreground">Sessions</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-success mb-1">25m</div>
            <div className="text-xs text-muted-foreground">Total Time</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">45</div>
            <div className="text-xs text-muted-foreground">Points Earned</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-secondary mb-1">7</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickStartSection;