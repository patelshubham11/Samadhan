import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';

// Import all components
import MoodTrendChart from './components/MoodTrendChart';
import CorrelationChart from './components/CorrelationChart';
import StressDetectionSummary from './components/StressDetectionSummary';
import WellnessToolsUsage from './components/WellnessToolsUsage';
import AchievementTimeline from './components/AchievementTimeline';
import InsightCards from './components/InsightCards';
import DataExportPanel from './components/DataExportPanel';

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);

    // Simulate stress detection after component mount
    const stressTimer = setTimeout(() => {
      setShowStressAlert(true);
    }, 5000);

    return () => clearTimeout(stressTimer);
  }, []);

  const handleStressAlertDismiss = () => {
    setShowStressAlert(false);
  };

  const handleGetSupport = () => {
    setShowStressAlert(false);
    // Navigate to wellness tools or AI chatbot
    console.log('Redirecting to wellness support...');
  };

  const handleEmergencyCall = () => {
    console.log('Emergency call initiated...');
    alert('Emergency services: Call 988 (Suicide & Crisis Lifeline) or 911 for immediate help.');
  };

  const handleCounselorChat = () => {
    console.log('Counselor chat initiated...');
    alert('Connecting you with a licensed counselor. Please wait...');
  };

  const handleCrisisResources = () => {
    console.log('Crisis resources accessed...');
    alert('Crisis resources and helplines are available 24/7. Check your email for detailed information.');
  };

  const handleViewStreakDetails = () => {
    console.log('Viewing streak analytics...');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={7}
        wellnessPoints={245}
        todayCompleted={true}
        onViewDetails={handleViewStreakDetails}
      />
      {/* Stress Alert Notification */}
      <StressAlertNotification
        isVisible={showStressAlert}
        stressLevel="moderate"
        onDismiss={handleStressAlertDismiss}
        onGetSupport={handleGetSupport}
      />
      {/* Crisis Support Button */}
      <CrisisSupportButton
        onEmergencyCall={handleEmergencyCall}
        onCounselorChat={handleCounselorChat}
        onCrisisResources={handleCrisisResources}
      />
      <motion.div
        className="container mx-auto px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Page Header */}
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
              <p className="text-muted-foreground">
                Comprehensive insights into your mental wellness journey and patterns
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Calendar" size={16} />
                <span>Last updated: {new Date()?.toLocaleDateString()}</span>
              </div>
              <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
                Refresh Data
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" variants={itemVariants}>
          <div className="bg-card rounded-lg border border-border p-4 text-center elevation-1">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">7.2</div>
            <div className="text-xs text-muted-foreground">Avg Mood Score</div>
          </div>
          
          <div className="bg-card rounded-lg border border-border p-4 text-center elevation-1">
            <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name="Activity" size={20} className="text-secondary" />
            </div>
            <div className="text-2xl font-bold text-foreground">23</div>
            <div className="text-xs text-muted-foreground">Stress Alerts</div>
          </div>
          
          <div className="bg-card rounded-lg border border-border p-4 text-center elevation-1">
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name="CheckCircle" size={20} className="text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground">78%</div>
            <div className="text-xs text-muted-foreground">Response Rate</div>
          </div>
          
          <div className="bg-card rounded-lg border border-border p-4 text-center elevation-1">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name="Star" size={20} className="text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground">245</div>
            <div className="text-xs text-muted-foreground">Wellness Points</div>
          </div>
        </motion.div>

        {/* Main Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div variants={itemVariants}>
            <MoodTrendChart 
              data={[]} // Add missing required prop
              timeRange={timeRange}
              onTimeRangeChange={setTimeRange}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <CorrelationChart />
          </motion.div>
        </div>

        {/* Stress Detection Summary */}
        <motion.div className="mb-8" variants={itemVariants}>
          <StressDetectionSummary />
        </motion.div>

        {/* Wellness Tools and Achievement Timeline */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div variants={itemVariants}>
            <WellnessToolsUsage />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <AchievementTimeline />
          </motion.div>
        </div>

        {/* AI Insights */}
        <motion.div className="mb-8" variants={itemVariants}>
          <InsightCards />
        </motion.div>

        {/* Data Export Panel */}
        <motion.div variants={itemVariants}>
          <DataExportPanel />
        </motion.div>

        {/* Footer Actions */}
        <motion.div 
          className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between"
          variants={itemVariants}
        >
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">
              Your data is encrypted and secure. Analytics are processed locally when possible.
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
              Analytics Settings
            </Button>
            <Button variant="outline" size="sm" iconName="HelpCircle" iconPosition="left">
              Help & Support
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AnalyticsDashboard;