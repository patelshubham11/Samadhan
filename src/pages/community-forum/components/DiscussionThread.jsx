import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DiscussionThread = ({ thread, onUpvote, onReply, onReport }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReply = () => {
    if (replyText?.trim()) {
      onReply(thread?.id, replyText);
      setReplyText('');
      setShowReplyForm(false);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const posted = new Date(timestamp);
    const diffInMinutes = Math.floor((now - posted) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 breathing-card">
      {/* Thread Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {thread?.author?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-foreground">{thread?.author}</h3>
              {thread?.isAnonymous && (
                <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                  Anonymous
                </span>
              )}
              {thread?.badges?.map((badge, index) => (
                <span key={index} className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{formatTimeAgo(thread?.timestamp)}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Flag"
            iconSize={14}
            onClick={() => onReport(thread?.id)}
            className="text-muted-foreground hover:text-error"
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="MoreHorizontal"
            iconSize={14}
            className="text-muted-foreground"
          />
        </div>
      </div>
      {/* Thread Title */}
      <h2 className="text-lg font-semibold text-foreground mb-3">{thread?.title}</h2>
      {/* Thread Content */}
      <div className="mb-4">
        <p className="text-foreground leading-relaxed">
          {isExpanded ? thread?.content : `${thread?.content?.substring(0, 200)}${thread?.content?.length > 200 ? '...' : ''}`}
        </p>
        {thread?.content?.length > 200 && (
          <Button
            variant="link"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 p-0 h-auto text-primary"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </Button>
        )}
      </div>
      {/* Thread Tags */}
      {thread?.tags && thread?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {thread?.tags?.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}
      {/* Thread Stats and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpvote(thread?.id)}
            className={`flex items-center space-x-2 ${
              thread?.isUpvoted ? 'text-primary' : 'text-muted-foreground hover:text-primary'
            }`}
          >
            <Icon name={thread?.isUpvoted ? "Heart" : "Heart"} size={16} />
            <span className="text-sm font-medium">{thread?.upvotes}</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="flex items-center space-x-2 text-muted-foreground hover:text-primary"
          >
            <Icon name="MessageCircle" size={16} />
            <span className="text-sm font-medium">{thread?.replies}</span>
          </Button>
          
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Eye" size={16} />
            <span className="text-sm">{thread?.views}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Share"
            iconSize={14}
            className="text-muted-foreground hover:text-primary"
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="Bookmark"
            iconSize={14}
            className="text-muted-foreground hover:text-primary"
          />
        </div>
      </div>
      {/* Reply Form */}
      {showReplyForm && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="space-y-3">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e?.target?.value)}
              placeholder="Share your thoughts and support..."
              className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              rows={3}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Smile"
                  iconSize={16}
                  className="text-muted-foreground"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Image"
                  iconSize={16}
                  className="text-muted-foreground"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReplyForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleReply}
                  disabled={!replyText?.trim()}
                >
                  Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscussionThread;