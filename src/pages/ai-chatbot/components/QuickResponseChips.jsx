import React from 'react';
import Button from '../../../components/ui/Button';

const QuickResponseChips = ({ onChipSelect, disabled = false }) => {
  const quickResponses = [
    {
      id: 1,
      text: "I\'m feeling anxious",
      icon: "AlertCircle",
      category: "emotion"
    },
    {
      id: 2,
      text: "Need study motivation",
      icon: "BookOpen",
      category: "academic"
    },
    {
      id: 3,
      text: "Can\'t sleep",
      icon: "Moon",
      category: "wellness"
    },
    {
      id: 4,
      text: "Feeling overwhelmed",
      icon: "Brain",
      category: "emotion"
    },
    {
      id: 5,
      text: "Breathing exercises",
      icon: "Wind",
      category: "wellness"
    },
    {
      id: 6,
      text: "Exam stress help",
      icon: "GraduationCap",
      category: "academic"
    }
  ];

  const handleChipClick = (response) => {
    if (!disabled) {
      onChipSelect(response?.text);
    }
  };

  return (
    <div className="mb-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick responses:</h3>
      <div className="flex flex-wrap gap-2">
        {quickResponses?.map((response) => (
          <Button
            key={response?.id}
            variant="outline"
            size="sm"
            onClick={() => handleChipClick(response)}
            disabled={disabled}
            iconName={response?.icon}
            iconPosition="left"
            iconSize={14}
            className="floating-interaction text-xs"
          >
            {response?.text}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickResponseChips;