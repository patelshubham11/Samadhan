import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BreathingExerciseCard = ({ onStartExercise }) => {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const breathingExercises = [
    {
      id: 1,
      name: "4-7-8 Technique",
      description: "Inhale for 4, hold for 7, exhale for 8",
      duration: "5 min",
      difficulty: "Beginner",
      benefits: ["Reduces anxiety", "Improves sleep"],
      color: "from-blue-400 to-blue-600"
    },
    {
      id: 2,
      name: "Box Breathing",
      description: "Equal counts for inhale, hold, exhale, hold",
      duration: "10 min",
      difficulty: "Intermediate",
      benefits: ["Enhances focus", "Calms mind"],
      color: "from-green-400 to-green-600"
    },
    {
      id: 3,
      name: "Deep Belly Breathing",
      description: "Focus on diaphragmatic breathing",
      duration: "8 min",
      difficulty: "Beginner",
      benefits: ["Reduces stress", "Lowers heart rate"],
      color: "from-purple-400 to-purple-600"
    }
  ];

  const startBreathingAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 3000);
  };

  const handleStartExercise = (exercise) => {
    setSelectedExercise(exercise);
    startBreathingAnimation();
    onStartExercise(exercise);
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
            <Icon name="Wind" size={24} color="white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">Breathing Exercises</h3>
            <p className="text-sm text-muted-foreground">Guided breathing for relaxation</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">12</div>
          <div className="text-xs text-muted-foreground">Sessions today</div>
        </div>
      </div>
      <div className="grid gap-4 mb-6">
        {breathingExercises?.map((exercise) => (
          <div
            key={exercise?.id}
            className={`breathing-card p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
              selectedExercise?.id === exercise?.id
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border hover:border-primary/50 hover:shadow-sm'
            }`}
            onClick={() => setSelectedExercise(exercise)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`w-8 h-8 bg-gradient-to-br ${exercise?.color} rounded-lg flex items-center justify-center`}>
                    <Icon name="Waves" size={16} color="white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{exercise?.name}</h4>
                    <p className="text-sm text-muted-foreground">{exercise?.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{exercise?.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="TrendingUp" size={12} />
                    <span>{exercise?.difficulty}</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {exercise?.benefits?.map((benefit, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-xs text-muted-foreground rounded-full"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ml-4">
                <Button
                  variant={selectedExercise?.id === exercise?.id ? "default" : "outline"}
                  size="sm"
                  onClick={(e) => {
                    e?.stopPropagation();
                    handleStartExercise(exercise);
                  }}
                  iconName="Play"
                  iconPosition="left"
                  className="floating-interaction"
                >
                  Start
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Breathing Animation Visualization */}
      {isAnimating && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card rounded-2xl p-8 max-w-md mx-4 text-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full animate-pulse opacity-20"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full animate-ping opacity-40"></div>
                <div className="absolute inset-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <Icon name="Wind" size={32} color="white" />
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Get Ready</h3>
            <p className="text-muted-foreground mb-4">Find a comfortable position and breathe naturally</p>
            <Button
              variant="outline"
              onClick={() => setIsAnimating(false)}
              iconName="X"
              iconPosition="left"
            >
              Close
            </Button>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Award" size={16} className="text-accent" />
          <span>+5 wellness points per session</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="BarChart3"
          iconPosition="left"
          className="text-primary"
        >
          View Progress
        </Button>
      </div>
    </div>
  );
};

export default BreathingExerciseCard;