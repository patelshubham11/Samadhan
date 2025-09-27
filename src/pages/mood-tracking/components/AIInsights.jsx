import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIInsights = ({ moodData, contextData, correlationData, onInsightAction }) => {
  const [insights, setInsights] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [expandedInsight, setExpandedInsight] = useState(null);

  // Mock AI insights based on mood patterns
  const generateInsights = () => {
    setIsGenerating(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const mockInsights = [
        {
          id: 1,
          type: 'pattern',
          priority: 'high',
          title: 'Sleep Quality Impact',
          summary: 'Your mood tends to be 40% higher on days with good sleep quality.',
          description: `I've noticed a strong correlation between your sleep quality and mood ratings. On days when you report "good" or "excellent" sleep, your average mood is 7.2/10, compared to 5.1/10 on days with poor sleep.\n\nThis suggests that prioritizing sleep hygiene could significantly improve your overall emotional well-being.`,
          recommendations: [
            'Establish a consistent bedtime routine','Limit screen time 1 hour before bed','Try the sleep meditation in Wellness Tools','Consider tracking your sleep patterns'
          ],
          actionType: 'sleep_tools',actionLabel: 'Explore Sleep Tools',confidence: 85,icon: 'Moon',color: 'text-blue-600',bgColor: 'bg-blue-50',borderColor: 'border-blue-200'
        },
        {
          id: 2,
          type: 'trend',priority: 'medium',title: 'Academic Stress Pattern',summary: 'Academic stress appears to be your primary mood influencer.',
          description: `Your mood entries show that academic-related stress is mentioned in 70% of your lower mood days (ratings below 5). However, you also show great resilience - your mood typically rebounds within 1-2 days.\n\nThis pattern suggests you have good coping mechanisms but might benefit from proactive stress management.`,
          recommendations: [
            'Try the breathing exercises during study breaks','Use the Pomodoro technique for better time management','Connect with study groups in the Community Forum','Schedule regular "worry time" to process academic concerns'
          ],
          actionType: 'stress_management',actionLabel: 'Try Stress Tools',confidence: 78,icon: 'Brain',color: 'text-purple-600',bgColor: 'bg-purple-50',borderColor: 'border-purple-200'
        },
        {
          id: 3,
          type: 'opportunity',priority: 'medium',title: 'Social Connection Boost',summary: 'Social activities consistently improve your mood by 2-3 points.',
          description: `Your data shows that days with social activities have an average mood rating of 7.8/10, significantly higher than days without social interaction (5.4/10).\n\nThis suggests that social connections are a powerful mood booster for you. Even brief social interactions seem to have a positive impact.`,
          recommendations: [
            'Schedule regular coffee dates with friends','Join study groups or campus activities','Use the Community Forum to connect with peers','Try video calls when in-person meetings aren\'t possible'
          ],
          actionType: 'community',
          actionLabel: 'Join Community',
          confidence: 82,
          icon: 'Users',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        },
        {
          id: 4,
          type: 'achievement',
          priority: 'low',
          title: 'Consistency Milestone',
          summary: 'You\'ve been tracking consistently for 7 days - great job!',
          description: `Congratulations on maintaining a 7-day mood tracking streak! This consistency is already providing valuable insights into your emotional patterns.\n\nConsistent tracking is one of the most effective ways to understand and improve your mental well-being. You're building a healthy habit that will serve you well.`,
          recommendations: [
            'Continue your daily tracking routine','Set up reminder notifications if helpful','Share your progress with a trusted friend','Celebrate small wins along the way'
          ],
          actionType: 'celebration',actionLabel: 'View Progress',confidence: 100,icon: 'Trophy',color: 'text-yellow-600',bgColor: 'bg-yellow-50',borderColor: 'border-yellow-200'
        }
      ];

      setInsights(mockInsights);
      setIsGenerating(false);
    }, 2000);
  };

  useEffect(() => {
    if (moodData || contextData || correlationData) {
      generateInsights();
    }
  }, [moodData, contextData, correlationData]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const toggleExpanded = (insightId) => {
    setExpandedInsight(expandedInsight === insightId ? null : insightId);
  };

  const handleInsightAction = (insight) => {
    onInsightAction(insight?.actionType, insight);
  };

  if (isGenerating) {
    return (
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="relative w-16 h-16 mx-auto mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon name="Brain" size={24} className="text-primary" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Analyzing Your Mood Patterns
          </h3>
          <p className="text-sm text-muted-foreground">
            AI is processing your data to generate personalized insights...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
          <p className="text-sm text-muted-foreground">
            Personalized recommendations based on your mood patterns
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={generateInsights}
          iconName="RefreshCw"
          iconSize={16}
          disabled={isGenerating}
        >
          Refresh
        </Button>
      </div>
      {/* Insights List */}
      <div className="space-y-4">
        {insights?.map((insight, index) => (
          <motion.div
            key={insight?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-lg border-2 ${insight?.bgColor} ${insight?.borderColor} transition-all duration-200`}
          >
            {/* Insight Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1">
                <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center ${insight?.borderColor} border-2`}>
                  <Icon name={insight?.icon} size={20} className={insight?.color} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className={`font-semibold ${insight?.color}`}>{insight?.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(insight?.priority)}`}>
                      {insight?.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{insight?.summary}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="Target" size={12} />
                      <span>{insight?.confidence}% confidence</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Lightbulb" size={12} />
                      <span>{insight?.type}</span>
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleExpanded(insight?.id)}
                iconName={expandedInsight === insight?.id ? "ChevronUp" : "ChevronDown"}
                iconSize={16}
              />
            </div>

            {/* Quick Action */}
            <div className="flex items-center space-x-2 mb-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleInsightAction(insight)}
                iconName="ArrowRight"
                iconPosition="right"
                className={`${insight?.color} border-current hover:bg-current hover:text-white`}
              >
                {insight?.actionLabel}
              </Button>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
              {expandedInsight === insight?.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-white/50 pt-4 space-y-4"
                >
                  {/* Detailed Description */}
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Detailed Analysis:</h5>
                    <p className="text-sm text-muted-foreground whitespace-pre-line">
                      {insight?.description}
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Recommendations:</h5>
                    <ul className="space-y-2">
                      {insight?.recommendations?.map((rec, recIndex) => (
                        <motion.li
                          key={recIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: recIndex * 0.1 }}
                          className="flex items-start space-x-2 text-sm text-muted-foreground"
                        >
                          <Icon name="CheckCircle" size={14} className={`${insight?.color} mt-0.5 flex-shrink-0`} />
                          <span>{rec}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      {/* Insights Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-4 bg-muted/50 border border-border rounded-lg"
      >
        <div className="flex items-start space-x-3">
          <Icon name="Sparkles" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-2">Key Takeaways</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>• Sleep quality has the strongest impact on your mood</p>
              <p>• Social connections consistently boost your emotional well-being</p>
              <p>• You show good resilience in bouncing back from difficult days</p>
              <p>• Consistent tracking is helping you build valuable self-awareness</p>
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Insights are updated based on your mood tracking patterns and are meant to complement, not replace, professional mental health advice.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AIInsights;