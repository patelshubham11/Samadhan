import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import VoiceInput from './VoiceInput';

const ChatInput = ({ onSendMessage, disabled = false, placeholder = "Type your message..." }) => {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      adjustTextareaHeight();
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleVoiceInput = (transcription) => {
    setMessage(transcription);
    setTimeout(() => {
      if (textareaRef?.current) {
        textareaRef?.current?.focus();
      }
    }, 100);
  };

  const adjustTextareaHeight = () => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  return (
    <div className="border-t border-border bg-card p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1">
          <div className={`relative bg-muted rounded-2xl transition-all duration-200 ${
            isFocused ? 'ring-2 ring-primary/20 bg-background' : ''
          }`}>
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              disabled={disabled}
              rows={1}
              className="w-full px-4 py-3 pr-12 bg-transparent border-none outline-none resize-none text-sm text-foreground placeholder-muted-foreground max-h-[120px]"
              style={{ minHeight: '44px' }}
            />
            
            {/* Character count for long messages */}
            {message?.length > 200 && (
              <div className="absolute bottom-1 right-12 text-xs text-muted-foreground">
                {message?.length}/500
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <VoiceInput 
            onVoiceInput={handleVoiceInput}
            disabled={disabled}
          />
          
          <Button
            type="submit"
            variant={message?.trim() ? "default" : "ghost"}
            size="icon"
            disabled={!message?.trim() || disabled}
            className="floating-interaction"
          >
            <Icon name="Send" size={18} />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;