import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityActivityFeed = () => {
  const navigate = useNavigate();
  const [expandedPost, setExpandedPost] = useState(null);

  // Mock community activity data
  const communityActivities = [
    {
      id: 1,
      type: 'support',
      user: {
        name: 'Sarah M.',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        level: 'Champion'
      },
      content: 'Just completed my first week of daily meditation! The breathing exercises really helped during my exam stress. Thank you to everyone who encouraged me! 🧘‍♀️',
      timestamp: '2 hours ago',
      reactions: { hearts: 12, support: 8 },
      category: 'Wellness Win'
    },
    {
      id: 2,
      type: 'question',
      user: {
        name: 'Alex R.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        level: 'Rising'
      },
      content: 'Has anyone tried the new sleep stories feature? I\'ve been having trouble falling asleep before exams and looking for recommendations.',
      timestamp: '4 hours ago',
      reactions: { hearts: 5, support: 15 },
      replies: 7,
      category: 'Sleep Support'
    },
    {
      id: 3,
      type: 'achievement',
      user: {
        name: 'Maya P.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        level: 'Master'
      },
      content: 'Reached my 30-day wellness streak today! 🎉 The mood tracking feature helped me identify patterns I never noticed before. Feeling more balanced than ever.',
      timestamp: '6 hours ago',
      reactions: { hearts: 24, support: 18 },
      category: 'Milestone'
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Wellness Win': return 'bg-success/10 text-success';
      case 'Sleep Support': return 'bg-primary/10 text-primary';
      case 'Milestone': return 'bg-accent/10 text-accent';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  const handleViewCommunity = () => {
    navigate('/community-forum');
  };

  const toggleExpanded = (postId) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };

  return (
    <div className="breathing-card bg-gradient-to-br from-primary/5 to-muted/5 border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Community Highlights</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleViewCommunity}
          iconName="Users"
          iconSize={16}
          className="floating-interaction"
        >
          Join Discussion
        </Button>
      </div>
      <div className="space-y-4">
        {communityActivities?.map((activity) => (
          <div
            key={activity?.id}
            className="floating-interaction bg-card border border-border rounded-lg p-4 cursor-pointer"
            onClick={() => toggleExpanded(activity?.id)}
          >
            <div className="flex items-start space-x-3">
              <img
                src={activity?.user?.avatar}
                alt={activity?.user?.name}
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => {
                  e.target.src = '/assets/images/no_image.png';
                }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-medium text-foreground">{activity?.user?.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity?.category)}`}>
                    {activity?.category}
                  </span>
                </div>
                
                <p className={`text-sm text-foreground mb-3 ${
                  expandedPost === activity?.id ? '' : 'line-clamp-2'
                }`}>
                  {activity?.content}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Heart" size={14} className="text-error" />
                      <span className="text-xs text-muted-foreground">{activity?.reactions?.hearts}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="HandHeart" size={14} className="text-primary" />
                      <span className="text-xs text-muted-foreground">{activity?.reactions?.support}</span>
                    </div>
                    {activity?.replies && (
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={14} className="text-secondary" />
                        <span className="text-xs text-muted-foreground">{activity?.replies}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{activity?.timestamp}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button
          variant="outline"
          onClick={handleViewCommunity}
          iconName="ArrowRight"
          iconPosition="right"
          className="floating-interaction"
        >
          View All Community Posts
        </Button>
      </div>
    </div>
  );
};

export default CommunityActivityFeed;