import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MoodTextInput = ({ value, onChange, placeholder = "How are you feeling today? Share your thoughts...", disabled = false }) => {
  const [charCount, setCharCount] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const maxChars = 500;

  useEffect(() => {
    setCharCount(value?.length || 0);
  }, [value]);

  const handleTextChange = (e) => {
    const text = e?.target?.value;
    if (text?.length <= maxChars) {
      onChange(text);
      setCharCount(text?.length);
    }
  };

  const getCharCountColor = () => {
    const percentage = (charCount / maxChars) * 100;
    if (percentage >= 90) return 'text-error';
    if (percentage >= 75) return 'text-warning';
    return 'text-muted-foreground';
  };

  const suggestedPrompts = [
    "What made you feel this way today?",
    "Describe your energy level right now",
    "What\'s on your mind?",
    "How was your sleep last night?",
    "What would make you feel better?"
  ];

  const insertPrompt = (prompt) => {
    if (!disabled) {
      const currentText = value || '';
      const newText = currentText ? `${currentText}\n\n${prompt} ` : `${prompt} `;
      if (newText?.length <= maxChars) {
        onChange(newText);
      }
    }
  };

  return (
    <div className="w-full">
      {/* Text Area */}
      <div className="relative">
        <motion.div
          animate={{
            borderColor: isFocused ? 'var(--color-primary)' : 'var(--color-border)',
            boxShadow: isFocused ? '0 0 0 3px rgba(79, 70, 229, 0.1)' : 'none'
          }}
          className="relative border-2 rounded-lg transition-all duration-200"
        >
          <textarea
            value={value || ''}
            onChange={handleTextChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            disabled={disabled}
            rows={6}
            className="w-full p-4 bg-transparent resize-none focus:outline-none text-foreground placeholder-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
          />
          
          {/* Character Count */}
          <div className="absolute bottom-3 right-3 flex items-center space-x-2">
            <span className={`text-xs font-medium ${getCharCountColor()}`}>
              {charCount}/{maxChars}
            </span>
          </div>
        </motion.div>
      </div>
      {/* Suggested Prompts */}
      {!disabled && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4"
        >
          <p className="text-sm text-muted-foreground mb-3 flex items-center">
            <Icon name="Lightbulb" size={16} className="mr-2" />
            Need inspiration? Try these prompts:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts?.map((prompt, index) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => insertPrompt(prompt)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-3 py-1.5 text-xs bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-full transition-all duration-200 border border-border hover:border-primary/30"
              >
                {prompt}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
      {/* Writing Tips */}
      {isFocused && !disabled && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 p-3 bg-primary/5 border border-primary/20 rounded-lg"
        >
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="text-primary font-medium mb-1">Writing Tips:</p>
              <ul className="text-muted-foreground space-y-1 text-xs">
                <li>• Be honest about your feelings</li>
                <li>• Include what triggered your mood</li>
                <li>• Note any physical sensations</li>
                <li>• Mention what might help you feel better</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MoodTextInput;