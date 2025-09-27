import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import ChatMessage from './ChatMessage';

const ConversationHistory = ({ messages, isTyping, stressLevel, onClearHistory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const filteredMessages = messages?.filter(message =>
    message?.content?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const getConversationStats = () => {
    const totalMessages = messages?.length;
    const userMessages = messages?.filter(msg => msg?.isUser)?.length;
    const aiMessages = totalMessages - userMessages;
    
    return { totalMessages, userMessages, aiMessages };
  };

  const stats = getConversationStats();

  if (messages?.length === 0 && !isTyping) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="MessageCircle" size={32} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Welcome to MindCare AI
          </h3>
          <p className="text-muted-foreground mb-6">
            I'm here to provide emotional support and help you manage stress. Start by sharing how you're feeling today.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span>Safe & confidential</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <span>Available 24/7</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Heart" size={16} className="text-error" />
              <span>Personalized support</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header with search and stats */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-3">
          <h2 className="font-semibold text-foreground">Conversation</h2>
          {stats?.totalMessages > 0 && (
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {stats?.totalMessages} messages
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSearch(!showSearch)}
            iconName="Search"
            iconSize={16}
            className="floating-interaction"
          />
          
          {messages?.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearHistory}
              iconName="Trash2"
              iconSize={16}
              className="floating-interaction text-error hover:text-error"
            />
          )}
        </div>
      </div>
      {/* Search bar */}
      {showSearch && (
        <div className="p-4 border-b border-border bg-muted/20">
          <Input
            type="search"
            placeholder="Search conversation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />
        </div>
      )}
      {/* Messages container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-background to-muted/20"
      >
        {filteredMessages?.map((message) => (
          <ChatMessage
            key={message?.id}
            message={message?.content}
            isUser={message?.isUser}
            timestamp={message?.timestamp}
            stressLevel={message?.stressLevel || stressLevel}
          />
        ))}
        
        {isTyping && (
          <ChatMessage
            message=""
            isUser={false}
            timestamp={new Date()}
            isTyping={true}
            stressLevel={stressLevel}
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Conversation insights */}
      {messages?.length > 5 && (
        <div className="p-3 bg-muted/30 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Session: {stats?.userMessages} you, {stats?.aiMessages} AI</span>
            <span>Stress level: {stressLevel}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationHistory;