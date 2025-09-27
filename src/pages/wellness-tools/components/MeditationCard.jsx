import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MeditationCard = ({ onStartMeditation }) => {
  const [selectedDuration, setSelectedDuration] = useState('10');
  const [selectedCategory, setSelectedCategory] = useState('mindfulness');

  const meditationSessions = [
    {
      id: 1,
      title: "Morning Mindfulness",
      category: "mindfulness",
      duration: "10 min",
      description: "Start your day with clarity and focus",
      instructor: "Dr. Sarah Chen",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      completed: true,
      rating: 4.8
    },
    {
      id: 2,
      title: "Stress Relief",
      category: "stress",
      duration: "15 min",
      description: "Release tension and find inner peace",
      instructor: "Michael Rodriguez",
      thumbnail: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?w=300&h=200&fit=crop",
      completed: false,
      rating: 4.9
    },
    {
      id: 3,
      title: "Sleep Preparation",
      category: "sleep",
      duration: "20 min",
      description: "Gentle meditation for better sleep",
      instructor: "Emma Thompson",
      thumbnail: "https://images.pixabay.com/photo/2017/03/26/21/54/yoga-2176668_1280.jpg?w=300&h=200&fit=crop",
      completed: false,
      rating: 4.7
    },
    {
      id: 4,
      title: "Focus Enhancement",
      category: "focus",
      duration: "12 min",
      description: "Improve concentration and mental clarity",
      instructor: "Dr. James Wilson",
      thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
      completed: true,
      rating: 4.6
    }
  ];

  const categories = [
    { id: 'mindfulness', name: 'Mindfulness', icon: 'Brain', color: 'text-blue-500' },
    { id: 'stress', name: 'Stress Relief', icon: 'Shield', color: 'text-green-500' },
    { id: 'sleep', name: 'Sleep', icon: 'Moon', color: 'text-purple-500' },
    { id: 'focus', name: 'Focus', icon: 'Target', color: 'text-orange-500' }
  ];

  const durations = ['5', '10', '15', '20', '30'];

  const filteredSessions = meditationSessions?.filter(session => 
    selectedCategory === 'all' || session?.category === selectedCategory
  );

  const handleStartMeditation = (session) => {
    onStartMeditation(session);
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
            <Icon name="Brain" size={24} color="white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">Guided Meditation</h3>
            <p className="text-sm text-muted-foreground">Mindfulness sessions for inner peace</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">8</div>
          <div className="text-xs text-muted-foreground">Sessions completed</div>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory('all')}
          className="floating-interaction"
        >
          All
        </Button>
        {categories?.map((category) => (
          <Button
            key={category?.id}
            variant={selectedCategory === category?.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category?.id)}
            iconName={category?.icon}
            iconPosition="left"
            className="floating-interaction"
          >
            {category?.name}
          </Button>
        ))}
      </div>
      {/* Duration Filter */}
      <div className="flex items-center space-x-2 mb-6">
        <span className="text-sm font-medium text-foreground">Duration:</span>
        <div className="flex space-x-1">
          {durations?.map((duration) => (
            <button
              key={duration}
              onClick={() => setSelectedDuration(duration)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                selectedDuration === duration
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {duration}m
            </button>
          ))}
        </div>
      </div>
      {/* Meditation Sessions */}
      <div className="grid gap-4 mb-6">
        {filteredSessions?.map((session) => (
          <div
            key={session?.id}
            className="breathing-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-sm transition-all duration-300"
          >
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={session?.thumbnail}
                  alt={session?.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
                {session?.completed && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Icon name="CheckCircle" size={20} color="white" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-foreground truncate">{session?.title}</h4>
                  {session?.completed && (
                    <Icon name="CheckCircle" size={16} className="text-success flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{session?.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{session?.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="User" size={12} />
                    <span>{session?.instructor}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="Star" size={12} className="text-accent" />
                    <span>{session?.rating}</span>
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0">
                <Button
                  variant={session?.completed ? "outline" : "default"}
                  size="sm"
                  onClick={() => handleStartMeditation(session)}
                  iconName={session?.completed ? "RotateCcw" : "Play"}
                  iconPosition="left"
                  className="floating-interaction"
                >
                  {session?.completed ? "Replay" : "Start"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Award" size={16} className="text-accent" />
          <span>+10 wellness points per session</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Download"
          iconPosition="left"
          className="text-primary"
        >
          Download for Offline
        </Button>
      </div>
    </div>
  );
};

export default MeditationCard;