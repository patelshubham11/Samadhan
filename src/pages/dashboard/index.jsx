import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';
import MoodSummaryCard from './components/MoodSummaryCard';
import WellnessStreakCard from './components/WellnessStreakCard';
import StressLevelVisualization from './components/StressLevelVisualization';
import QuickActionCards from './components/QuickActionCards';
import WeeklyMoodTrends from './components/WeeklyMoodTrends';
import GamificationSection from './components/GamificationSection';
import CommunityActivityFeed from './components/CommunityActivityFeed';

const Dashboard = () => {
  const navigate = useNavigate();
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    // Simulate stress detection after 3 seconds
    const stressTimer = setTimeout(() => {
      setShowStressAlert(true);
    }, 3000);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(stressTimer);
    };
  }, []);

  const handleLogMood = () => {
    navigate('/mood-tracking');
  };

  const handleViewAnalytics = () => {
    navigate('/analytics-dashboard');
  };

  const handleViewWellnessTools = () => {
    navigate('/wellness-tools');
  };

  const handleViewFullAnalytics = () => {
    navigate('/analytics-dashboard');
  };

  const handleViewAchievements = () => {
    navigate('/analytics-dashboard');
  };

  const handleDismissStressAlert = () => {
    setShowStressAlert(false);
  };

  const handleGetSupport = () => {
    navigate('/ai-chatbot');
    setShowStressAlert(false);
  };

  const handleEmergencyCall = () => {
    // Mock emergency call functionality
    alert('Emergency Helpline: 988 (Suicide & Crisis Lifeline)\n\nThis would normally initiate a call to crisis support services.');
  };

  const handleCounselorChat = () => {
    navigate('/ai-chatbot');
  };

  const handleCrisisResources = () => {
    navigate('/wellness-tools');
  };

  const handleViewStreakDetails = () => {
    navigate('/analytics-dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <div className="w-6 h-6 bg-primary rounded-full animate-ping" />
            </div>
            <p className="text-muted-foreground">Loading your wellness dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={12}
        wellnessPoints={1247}
        todayCompleted={true}
        onViewDetails={handleViewStreakDetails}
      />

      {/* Stress Alert Notification */}
      <StressAlertNotification
        isVisible={showStressAlert}
        stressLevel="moderate"
        onDismiss={handleDismissStressAlert}
        onGetSupport={handleGetSupport}
      />

      {/* Crisis Support Button */}
      <CrisisSupportButton
        onEmergencyCall={handleEmergencyCall}
        onCounselorChat={handleCounselorChat}
        onCrisisResources={handleCrisisResources}
      />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's your wellness overview for today, September 26, 2025
          </p>
        </div>

        {/* Top Row - Key Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <MoodSummaryCard onLogMood={handleLogMood} />
          <WellnessStreakCard onViewAnalytics={handleViewAnalytics} />
          <StressLevelVisualization onViewDetails={handleViewWellnessTools} />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <QuickActionCards />
        </div>

        {/* Analytics and Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <WeeklyMoodTrends onViewFullAnalytics={handleViewFullAnalytics} />
          <GamificationSection onViewAchievements={handleViewAchievements} />
        </div>

        {/* Community Activity */}
        <div className="mb-8">
          <CommunityActivityFeed />
        </div>

        {/* Bottom Spacing for Mobile FAB */}
        <div className="h-20 md:h-0" />
      </main>
    </div>
  );
};

export default Dashboard;