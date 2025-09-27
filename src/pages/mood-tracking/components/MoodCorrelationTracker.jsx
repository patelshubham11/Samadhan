import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MoodCorrelationTracker = ({ onCorrelationChange, disabled = false }) => {
  const [correlations, setCorrelations] = useState({
    academic: 5,
    productivity: 5,
    social: 5,
    physical: 5
  });

  const correlationCategories = [
    {
      id: 'academic',
      title: 'Academic Performance',
      icon: 'GraduationCap',
      description: 'How well did you perform academically today?',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 'productivity',
      title: 'Productivity Level',
      icon: 'Target',
      description: 'How productive were you today?',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      id: 'social',
      title: 'Social Interactions',
      icon: 'Users',
      description: 'How were your social interactions?',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      id: 'physical',
      title: 'Physical Well-being',
      icon: 'Heart',
      description: 'How did you feel physically?',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    }
  ];

  const getScaleLabel = (value) => {
    if (value <= 2) return 'Poor';
    if (value <= 4) return 'Below Average';
    if (value <= 6) return 'Average';
    if (value <= 8) return 'Good';
    return 'Excellent';
  };

  const getScaleColor = (value) => {
    if (value <= 2) return 'text-red-500';
    if (value <= 4) return 'text-orange-500';
    if (value <= 6) return 'text-yellow-500';
    if (value <= 8) return 'text-green-500';
    return 'text-green-600';
  };

  const handleCorrelationChange = (categoryId, value) => {
    if (disabled) return;

    const newCorrelations = {
      ...correlations,
      [categoryId]: value
    };
    
    setCorrelations(newCorrelations);
    onCorrelationChange(newCorrelations);
  };

  return (
    <div className="w-full space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          How did your mood affect these areas?
        </h3>
        <p className="text-sm text-muted-foreground">
          Rate each area from 1 (poor) to 10 (excellent)
        </p>
      </div>
      {correlationCategories?.map((category, index) => (
        <motion.div
          key={category?.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`p-4 rounded-lg border-2 ${category?.bgColor} ${category?.borderColor} transition-all duration-200`}
        >
          {/* Category Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center ${category?.borderColor} border-2`}>
              <Icon name={category?.icon} size={20} className={category?.color} />
            </div>
            <div className="flex-1">
              <h4 className={`font-semibold ${category?.color}`}>{category?.title}</h4>
              <p className="text-sm text-muted-foreground">{category?.description}</p>
            </div>
          </div>

          {/* Rating Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Rating:</span>
              <div className="flex items-center space-x-2">
                <span className={`text-lg font-bold ${getScaleColor(correlations?.[category?.id])}`}>
                  {correlations?.[category?.id]}
                </span>
                <span className={`text-sm font-medium ${getScaleColor(correlations?.[category?.id])}`}>
                  {getScaleLabel(correlations?.[category?.id])}
                </span>
              </div>
            </div>

            {/* Custom Slider */}
            <div className="relative">
              <input
                type="range"
                min="1"
                max="10"
                value={correlations?.[category?.id]}
                onChange={(e) => handleCorrelationChange(category?.id, parseInt(e?.target?.value))}
                disabled={disabled}
                className="w-full h-2 bg-white rounded-lg appearance-none cursor-pointer slider-thumb border border-gray-200"
                style={{
                  background: `linear-gradient(to right, #ef4444 0%, #f59e0b 25%, #eab308 50%, #22c55e 75%, #16a34a 100%)`
                }}
              />
              
              {/* Scale Markers */}
              <div className="flex justify-between mt-2 px-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleCorrelationChange(category?.id, value)}
                    disabled={disabled}
                    className={`w-6 h-6 rounded-full text-xs font-medium transition-all duration-200 ${
                      correlations?.[category?.id] === value
                        ? `${category?.color} bg-white border-2 ${category?.borderColor} shadow-md`
                        : 'text-muted-foreground hover:text-foreground bg-white/50 border border-gray-200 hover:border-gray-300'
                    } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'}`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-white rounded-full h-2 border border-gray-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(correlations?.[category?.id] / 10) * 100}%` }}
                transition={{ duration: 0.3 }}
                className={`h-full rounded-full ${
                  correlations?.[category?.id] <= 2 ? 'bg-red-500' :
                  correlations?.[category?.id] <= 4 ? 'bg-orange-500' :
                  correlations?.[category?.id] <= 6 ? 'bg-yellow-500' :
                  correlations?.[category?.id] <= 8 ? 'bg-green-500' : 'bg-green-600'
                }`}
              />
            </div>
          </div>
        </motion.div>
      ))}
      {/* Correlation Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-4 bg-muted/50 border border-border rounded-lg"
      >
        <div className="flex items-start space-x-3">
          <Icon name="BarChart3" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-2">Correlation Summary</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {correlationCategories?.map((category) => (
                <div key={category?.id} className="flex justify-between">
                  <span className="text-muted-foreground">{category?.title}:</span>
                  <span className={`font-medium ${getScaleColor(correlations?.[category?.id])}`}>
                    {correlations?.[category?.id]}/10
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Average Score:</span>
                <span className={`font-bold ${getScaleColor(
                  Math.round(Object.values(correlations)?.reduce((a, b) => a + b, 0) / Object.values(correlations)?.length)
                )}`}>
                  {(Object.values(correlations)?.reduce((a, b) => a + b, 0) / Object.values(correlations)?.length)?.toFixed(1)}/10
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MoodCorrelationTracker;