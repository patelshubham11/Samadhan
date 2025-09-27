import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ContextualPrompts = ({ onSelectionChange, disabled = false }) => {
  const [selections, setSelections] = useState({
    sleep: null,
    stress: [],
    activities: [],
    energy: null
  });

  const promptCategories = [
    {
      id: 'sleep',
      title: 'Sleep Quality',
      icon: 'Moon',
      type: 'single',
      options: [
        { id: 'excellent', label: 'Excellent', emoji: '😴', color: 'bg-green-100 text-green-700 border-green-200' },
        { id: 'good', label: 'Good', emoji: '😊', color: 'bg-blue-100 text-blue-700 border-blue-200' },
        { id: 'fair', label: 'Fair', emoji: '😐', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
        { id: 'poor', label: 'Poor', emoji: '😞', color: 'bg-red-100 text-red-700 border-red-200' }
      ]
    },
    {
      id: 'stress',
      title: 'Stress Factors',
      icon: 'AlertCircle',
      type: 'multiple',
      options: [
        { id: 'academic', label: 'Academic Work', emoji: '📚', color: 'bg-purple-100 text-purple-700 border-purple-200' },
        { id: 'social', label: 'Social Issues', emoji: '👥', color: 'bg-pink-100 text-pink-700 border-pink-200' },
        { id: 'financial', label: 'Financial', emoji: '💰', color: 'bg-green-100 text-green-700 border-green-200' },
        { id: 'family', label: 'Family', emoji: '🏠', color: 'bg-orange-100 text-orange-700 border-orange-200' },
        { id: 'health', label: 'Health', emoji: '🏥', color: 'bg-red-100 text-red-700 border-red-200' },
        { id: 'work', label: 'Work/Job', emoji: '💼', color: 'bg-blue-100 text-blue-700 border-blue-200' }
      ]
    },
    {
      id: 'activities',
      title: 'Today\'s Activities',
      icon: 'Activity',
      type: 'multiple',
      options: [
        { id: 'exercise', label: 'Exercise', emoji: '🏃', color: 'bg-green-100 text-green-700 border-green-200' },
        { id: 'study', label: 'Studying', emoji: '📖', color: 'bg-blue-100 text-blue-700 border-blue-200' },
        { id: 'social', label: 'Socializing', emoji: '🎉', color: 'bg-pink-100 text-pink-700 border-pink-200' },
        { id: 'work', label: 'Working', emoji: '💻', color: 'bg-gray-100 text-gray-700 border-gray-200' },
        { id: 'relax', label: 'Relaxing', emoji: '🧘', color: 'bg-purple-100 text-purple-700 border-purple-200' },
        { id: 'creative', label: 'Creative Work', emoji: '🎨', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' }
      ]
    },
    {
      id: 'energy',
      title: 'Energy Level',
      icon: 'Zap',
      type: 'single',
      options: [
        { id: 'high', label: 'High Energy', emoji: '⚡', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
        { id: 'moderate', label: 'Moderate', emoji: '🔋', color: 'bg-green-100 text-green-700 border-green-200' },
        { id: 'low', label: 'Low Energy', emoji: '🪫', color: 'bg-orange-100 text-orange-700 border-orange-200' },
        { id: 'exhausted', label: 'Exhausted', emoji: '😴', color: 'bg-red-100 text-red-700 border-red-200' }
      ]
    }
  ];

  const handleSelection = (categoryId, optionId, type) => {
    if (disabled) return;

    let newSelections = { ...selections };

    if (type === 'single') {
      newSelections[categoryId] = newSelections?.[categoryId] === optionId ? null : optionId;
    } else {
      const currentSelections = newSelections?.[categoryId] || [];
      if (currentSelections?.includes(optionId)) {
        newSelections[categoryId] = currentSelections?.filter(id => id !== optionId);
      } else {
        newSelections[categoryId] = [...currentSelections, optionId];
      }
    }

    setSelections(newSelections);
    onSelectionChange(newSelections);
  };

  const isSelected = (categoryId, optionId, type) => {
    if (type === 'single') {
      return selections?.[categoryId] === optionId;
    } else {
      return selections?.[categoryId]?.includes(optionId) || false;
    }
  };

  return (
    <div className="w-full space-y-6">
      {promptCategories?.map((category, categoryIndex) => (
        <motion.div
          key={category?.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: categoryIndex * 0.1 }}
          className="space-y-3"
        >
          {/* Category Header */}
          <div className="flex items-center space-x-2">
            <Icon name={category?.icon} size={20} className="text-primary" />
            <h3 className="font-semibold text-foreground">{category?.title}</h3>
            {category?.type === 'multiple' && (
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                Multiple selection
              </span>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {category?.options?.map((option) => {
              const selected = isSelected(category?.id, option?.id, category?.type);
              
              return (
                <motion.button
                  key={option?.id}
                  type="button"
                  onClick={() => handleSelection(category?.id, option?.id, category?.type)}
                  disabled={disabled}
                  whileHover={{ scale: disabled ? 1 : 1.02 }}
                  whileTap={{ scale: disabled ? 1 : 0.98 }}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 text-left relative overflow-hidden ${
                    selected 
                      ? `${option?.color} border-current shadow-md` 
                      : 'bg-card hover:bg-muted border-border hover:border-primary/30'
                  } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{option?.emoji}</span>
                    <span className={`text-sm font-medium ${
                      selected ? 'text-current' : 'text-foreground'
                    }`}>
                      {option?.label}
                    </span>
                  </div>
                  {/* Selection Indicator */}
                  <AnimatePresence>
                    {selected && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute top-2 right-2"
                      >
                        <Icon name="Check" size={16} className="text-current" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      ))}
      {/* Selection Summary */}
      <AnimatePresence>
        {Object.values(selections)?.some(selection => 
          selection !== null && (Array.isArray(selection) ? selection?.length > 0 : true)
        ) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 bg-primary/5 border border-primary/20 rounded-lg"
          >
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-primary mb-2">Context Captured</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  {selections?.sleep && (
                    <p>Sleep: {promptCategories?.[0]?.options?.find(opt => opt?.id === selections?.sleep)?.label}</p>
                  )}
                  {selections?.energy && (
                    <p>Energy: {promptCategories?.[3]?.options?.find(opt => opt?.id === selections?.energy)?.label}</p>
                  )}
                  {selections?.stress?.length > 0 && (
                    <p>Stress factors: {selections?.stress?.length} selected</p>
                  )}
                  {selections?.activities?.length > 0 && (
                    <p>Activities: {selections?.activities?.length} selected</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContextualPrompts;