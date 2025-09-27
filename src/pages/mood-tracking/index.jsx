import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';

// Import mood tracking components
import MoodSlider from './components/MoodSlider';
import MoodTextInput from './components/MoodTextInput';
import VoiceInput from './components/VoiceInput';
import ContextualPrompts from './components/ContextualPrompts';
import MoodCorrelationTracker from './components/MoodCorrelationTracker';
import MoodTimeline from './components/MoodTimeline';
import AIInsights from './components/AIInsights';

const MoodTracking = () => {
  const navigate = useNavigate();
  
  // Main mood tracking state
  const [currentMood, setCurrentMood] = useState(5);
  const [moodDescription, setMoodDescription] = useState('');
  const [contextSelections, setContextSelections] = useState({});
  const [correlationData, setCorrelationData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  
  // UI state
  const [activeTab, setActiveTab] = useState('log'); // log, history, insights
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [wellnessStreak, setWellnessStreak] = useState(7);
  const [wellnessPoints, setWellnessPoints] = useState(245);

  // Check for stress indicators
  useEffect(() => {
    if (currentMood <= 4 || contextSelections?.stress?.length > 2) {
      setShowStressAlert(true);
    } else {
      setShowStressAlert(false);
    }
  }, [currentMood, contextSelections]);

  const handleVoiceTranscription = (transcript) => {
    setMoodDescription(prev => prev ? `${prev}\n\n${transcript}` : transcript);
  };

  const handleContextChange = (selections) => {
    setContextSelections(selections);
  };

  const handleCorrelationChange = (correlations) => {
    setCorrelationData(correlations);
  };

  const handleSubmitMoodEntry = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Calculate wellness points based on mood and completeness
    const basePoints = Math.max(5, Math.floor(currentMood * 2));
    const completionBonus = (moodDescription ? 5 : 0) + 
                           (Object.keys(contextSelections)?.length > 0 ? 5 : 0) + 
                           (Object.keys(correlationData)?.length > 0 ? 5 : 0);
    const totalPoints = basePoints + completionBonus;
    
    // Update wellness data
    setWellnessPoints(prev => prev + totalPoints);
    setWellnessStreak(prev => prev + 1);
    
    // Show success animation
    setShowSuccessAnimation(true);
    setIsSubmitting(false);
    
    // Reset form after success
    setTimeout(() => {
      setShowSuccessAnimation(false);
      // Optionally reset form or switch to history tab
      setActiveTab('history');
    }, 3000);
  };

  const handleEditEntry = (entryId) => {
    // Switch to log tab and populate with entry data for editing
    setActiveTab('log');
    // In a real app, you would load the entry data here
  };

  const handleInsightAction = (actionType, insight) => {
    switch (actionType) {
      case 'sleep_tools': navigate('/wellness-tools?category=sleep');
        break;
      case 'stress_management': navigate('/wellness-tools?category=stress');
        break;
      case 'community': navigate('/community-forum');
        break;
      case 'celebration': navigate('/analytics-dashboard');
        break;
      default:
        break;
    }
  };

  const handleStressSupport = () => {
    navigate('/wellness-tools?category=stress');
    setShowStressAlert(false);
  };

  const handleEmergencyCall = () => {
    // In a real app, this would initiate emergency protocols
    alert('Emergency helpline: 988 (Suicide & Crisis Lifeline)\n\nThis is a mock implementation. In a real app, this would connect to actual crisis support services.');
  };

  const handleCounselorChat = () => {
    navigate('/ai-chatbot?mode=crisis');
  };

  const handleCrisisResources = () => {
    navigate('/wellness-tools?category=crisis');
  };

  const handleViewWellnessDetails = () => {
    navigate('/analytics-dashboard');
  };

  const tabs = [
    { id: 'log', label: 'Log Mood', icon: 'Plus' },
    { id: 'history', label: 'History', icon: 'Calendar' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' }
  ];

  const isFormComplete = currentMood && (moodDescription || Object.keys(contextSelections)?.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={wellnessStreak}
        wellnessPoints={wellnessPoints}
        todayCompleted={activeTab === 'history'}
        onViewDetails={handleViewWellnessDetails}
      />
      {/* Stress Alert Notification */}
      <StressAlertNotification
        isVisible={showStressAlert}
        stressLevel={currentMood <= 3 ? 'high' : 'moderate'}
        onDismiss={() => setShowStressAlert(false)}
        onGetSupport={handleStressSupport}
      />
      {/* Crisis Support Button */}
      <CrisisSupportButton
        onEmergencyCall={handleEmergencyCall}
        onCounselorChat={handleCounselorChat}
        onCrisisResources={handleCrisisResources}
      />
      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccessAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Icon name="CheckCircle" size={32} className="text-success" />
              </motion.div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Mood Logged!</h3>
              <p className="text-muted-foreground mb-4">
                Great job tracking your mood. You earned {Math.max(5, Math.floor(currentMood * 2)) + 
                ((moodDescription ? 5 : 0) + (Object.keys(contextSelections)?.length > 0 ? 5 : 0) + 
                (Object.keys(correlationData)?.length > 0 ? 5 : 0))} wellness points!
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-success">
                <Icon name="Star" size={16} />
                <span>Streak: {wellnessStreak} days</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Mood Tracking</h1>
          <p className="text-muted-foreground">
            Track your daily emotions and discover patterns in your mental well-being
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-muted p-1 rounded-lg">
            {tabs?.map((tab) => (
              <Button
                key={tab?.id}
                variant={activeTab === tab?.id ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab(tab?.id)}
                iconName={tab?.icon}
                iconPosition="left"
                className="mx-1"
              >
                {tab?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'log' && (
            <motion.div
              key="log"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              {/* Mood Slider Section */}
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
                  How are you feeling today?
                </h2>
                <MoodSlider
                  value={currentMood}
                  onChange={setCurrentMood}
                  disabled={isSubmitting}
                />
              </div>

              {/* Text and Voice Input Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Describe Your Mood
                  </h3>
                  <MoodTextInput
                    value={moodDescription}
                    onChange={setMoodDescription}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                  <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
                    Voice Input
                  </h3>
                  <VoiceInput
                    onTranscription={handleVoiceTranscription}
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Contextual Prompts Section */}
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Additional Context
                </h3>
                <ContextualPrompts
                  onSelectionChange={handleContextChange}
                  disabled={isSubmitting}
                />
              </div>

              {/* Mood Correlation Section */}
              <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <MoodCorrelationTracker
                  onCorrelationChange={handleCorrelationChange}
                  disabled={isSubmitting}
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  variant="default"
                  size="lg"
                  onClick={handleSubmitMoodEntry}
                  disabled={!isFormComplete || isSubmitting}
                  loading={isSubmitting}
                  iconName="Save"
                  iconPosition="left"
                  className="px-8"
                >
                  {isSubmitting ? 'Saving Entry...' : 'Save Mood Entry'}
                </Button>
                {!isFormComplete && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Please set your mood and add some context to continue
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <MoodTimeline
                onEditEntry={handleEditEntry}
                disabled={isSubmitting}
              />
            </motion.div>
          )}

          {activeTab === 'insights' && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <AIInsights
                moodData={currentMood}
                contextData={contextSelections}
                correlationData={correlationData}
                onInsightAction={handleInsightAction}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Button
            variant="outline"
            onClick={() => navigate('/wellness-tools')}
            iconName="Sparkles"
            iconPosition="left"
            className="h-12"
          >
            Wellness Tools
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/ai-chatbot')}
            iconName="MessageCircle"
            iconPosition="left"
            className="h-12"
          >
            AI Support Chat
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/analytics-dashboard')}
            iconName="BarChart3"
            iconPosition="left"
            className="h-12"
          >
            View Analytics
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default MoodTracking;