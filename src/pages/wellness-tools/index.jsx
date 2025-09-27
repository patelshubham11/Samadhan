import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import BreathingExerciseCard from './components/BreathingExerciseCard';
import MeditationCard from './components/MeditationCard';
import FocusMusicPlayer from './components/FocusMusicPlayer';
import QuickStartSection from './components/QuickStartSection';
import OfflineIndicator from './components/OfflineIndicator';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const WellnessTools = () => {
  const navigate = useNavigate();
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [activeSession, setActiveSession] = useState(null);
  const [wellnessStats, setWellnessStats] = useState({
    currentStreak: 7,
    wellnessPoints: 245,
    todayCompleted: true,
    totalSessions: 156,
    favoriteTools: ['breathing', 'meditation']
  });

  useEffect(() => {
    // Simulate stress detection
    const stressTimer = setTimeout(() => {
      setShowStressAlert(true);
    }, 10000);

    return () => clearTimeout(stressTimer);
  }, []);

  const handleStartBreathingExercise = (exercise) => {
    setActiveSession({ type: 'breathing', data: exercise });
    console.log('Starting breathing exercise:', exercise);
  };

  const handleStartMeditation = (session) => {
    setActiveSession({ type: 'meditation', data: session });
    console.log('Starting meditation session:', session);
  };

  const handlePlayTrack = (track) => {
    setActiveSession({ type: 'music', data: track });
    console.log('Playing track:', track);
  };

  const handleQuickStart = (tool) => {
    setActiveSession({ type: 'quickstart', data: tool });
    console.log('Quick starting tool:', tool);
  };

  const handleViewAnalytics = () => {
    navigate('/analytics-dashboard');
  };

  const handleEmergencyCall = () => {
    console.log('Emergency call initiated');
    alert('Emergency helpline: 988 (Suicide & Crisis Lifeline)\nYou are not alone. Help is available 24/7.');
  };

  const handleCounselorChat = () => {
    navigate('/ai-chatbot');
  };

  const handleCrisisResources = () => {
    console.log('Opening crisis resources');
    alert('Crisis resources and support information would be displayed here.');
  };

  const handleGetSupport = () => {
    navigate('/ai-chatbot');
  };

  const handleSyncData = () => {
    console.log('Syncing offline data...');
  };

  const handleDismissStressAlert = () => {
    setShowStressAlert(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={wellnessStats?.currentStreak}
        wellnessPoints={wellnessStats?.wellnessPoints}
        todayCompleted={wellnessStats?.todayCompleted}
        onViewDetails={handleViewAnalytics}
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
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Wellness Tools</h1>
              <p className="text-muted-foreground">
                Therapeutic features to support your mental well-being
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/mood-tracking')}
                iconName="Heart"
                iconPosition="left"
                className="floating-interaction"
              >
                Track Mood
              </Button>
              <Button
                variant="default"
                onClick={handleViewAnalytics}
                iconName="BarChart3"
                iconPosition="left"
                className="floating-interaction"
              >
                View Analytics
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary mb-1">{wellnessStats?.totalSessions}</div>
              <div className="text-xs text-muted-foreground">Total Sessions</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-success mb-1">2.5h</div>
              <div className="text-xs text-muted-foreground">Today's Practice</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-accent mb-1">{wellnessStats?.wellnessPoints}</div>
              <div className="text-xs text-muted-foreground">Wellness Points</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-secondary mb-1">{wellnessStats?.currentStreak}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </div>

        {/* Active Session Banner */}
        {activeSession && (
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon 
                    name={activeSession?.type === 'breathing' ? 'Wind' : activeSession?.type === 'meditation' ? 'Brain' : 'Music'} 
                    size={24} 
                    color="white" 
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Session Active</h3>
                  <p className="opacity-90">{activeSession?.data?.title || activeSession?.data?.name}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveSession(null)}
                iconName="X"
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                End Session
              </Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Tools */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Start Section */}
            <QuickStartSection onQuickStart={handleQuickStart} />

            {/* Breathing Exercises */}
            <BreathingExerciseCard onStartExercise={handleStartBreathingExercise} />

            {/* Guided Meditation */}
            <MeditationCard onStartMeditation={handleStartMeditation} />

            {/* Focus Music Player */}
            <FocusMusicPlayer onPlayTrack={handlePlayTrack} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Offline Indicator */}
            <OfflineIndicator onSyncData={handleSyncData} />

            {/* Achievement Progress */}
            <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-full flex items-center justify-center">
                  <Icon name="Trophy" size={20} color="white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Achievements</h3>
                  <p className="text-sm text-muted-foreground">Your wellness milestones</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                      <Icon name="CheckCircle" size={16} className="text-success" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Week Warrior</h4>
                      <p className="text-xs text-muted-foreground">7-day streak completed</p>
                    </div>
                  </div>
                  <div className="text-xs text-success font-medium">Unlocked</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="Target" size={16} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Focus Master</h4>
                      <p className="text-xs text-muted-foreground">50 meditation sessions</p>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">38/50</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <Icon name="Award" size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-muted-foreground text-sm">Zen Explorer</h4>
                      <p className="text-xs text-muted-foreground">Try all tool categories</p>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">2/4</div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName="Award"
                iconPosition="left"
                className="mt-4 floating-interaction"
              >
                View All Achievements
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate('/mood-tracking')}
                  iconName="Heart"
                  iconPosition="left"
                  className="floating-interaction justify-start"
                >
                  Log Current Mood
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate('/ai-chatbot')}
                  iconName="MessageCircle"
                  iconPosition="left"
                  className="floating-interaction justify-start"
                >
                  Chat with AI Support
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => navigate('/community-forum')}
                  iconName="Users"
                  iconPosition="left"
                  className="floating-interaction justify-start"
                >
                  Join Community
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={handleViewAnalytics}
                  iconName="BarChart3"
                  iconPosition="left"
                  className="floating-interaction justify-start"
                >
                  View Progress
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WellnessTools;