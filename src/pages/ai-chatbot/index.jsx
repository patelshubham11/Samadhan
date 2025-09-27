import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';
import ConversationHistory from './components/ConversationHistory';
import ChatInput from './components/ChatInput';
import QuickResponseChips from './components/QuickResponseChips';
import AIAvatar from './components/AIAvatar';
import StressDetectionAlert from './components/StressDetectionAlert';
import SuggestedActions from './components/SuggestedActions';

const AIChatbot = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [stressLevel, setStressLevel] = useState('normal');
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [aiMood, setAiMood] = useState('neutral');
  const [conversationContext, setConversationContext] = useState({
    sessionStart: new Date(),
    messageCount: 0,
    stressIndicators: [],
    topics: []
  });

  // Mock conversation data
  const mockInitialMessages = [
    {
      id: 1,
      content: "Hello! I'm MindCare AI, your personal emotional support companion. I'm here to listen and help you navigate through any challenges you're facing. How are you feeling today?",
      isUser: false,
      timestamp: new Date(Date.now() - 300000),
      stressLevel: 'normal'
    }
  ];

  // AI response templates based on stress level
  const getAIResponse = (userMessage, currentStressLevel) => {
    const stressKeywords = ['stressed', 'anxious', 'overwhelmed', 'panic', 'worried', 'exam', 'deadline', 'pressure'];
    const positiveKeywords = ['good', 'great', 'happy', 'excited', 'confident', 'motivated'];
    
    const hasStressKeywords = stressKeywords?.some(keyword => 
      userMessage?.toLowerCase()?.includes(keyword)
    );
    const hasPositiveKeywords = positiveKeywords?.some(keyword => 
      userMessage?.toLowerCase()?.includes(keyword)
    );

    let newStressLevel = currentStressLevel;
    let response = "";
    let mood = 'neutral';

    if (hasStressKeywords) {
      newStressLevel = 'high';
      mood = 'concerned';
      response = `I can sense that you're going through a challenging time right now. It's completely normal to feel this way, especially with academic pressures.\n\nLet's work through this together. First, take a deep breath with me. Here are some immediate steps that might help:\n\n• Try the 4-7-8 breathing technique\n• Break down overwhelming tasks into smaller steps\n• Remember that this feeling is temporary\n\nWould you like me to guide you through a quick breathing exercise, or would you prefer to talk more about what's specifically causing you stress?`;
    } else if (hasPositiveKeywords) {
      newStressLevel = 'normal';
      mood = 'happy';
      response = `That's wonderful to hear! I'm so glad you're feeling positive today. It's important to acknowledge and celebrate these good moments.\n\nSince you're in a good headspace, this might be a great time to:\n\n• Set some wellness goals for the week\n• Practice gratitude journaling\n• Build on this positive momentum\n\nIs there anything specific that's contributing to your good mood today? I'd love to help you maintain this positive energy!`;
    } else if (userMessage?.toLowerCase()?.includes('sleep') || userMessage?.toLowerCase()?.includes('tired')) {
      newStressLevel = 'moderate';
      mood = 'supportive';
      response = `Sleep issues can really impact how we feel and perform academically. You're not alone in this - many students struggle with sleep patterns.\n\nHere are some evidence-based strategies that might help:\n\n• Establish a consistent bedtime routine\n• Limit screen time 1 hour before bed\n• Try progressive muscle relaxation\n• Keep your room cool and dark\n\nWould you like me to guide you through a relaxation technique, or shall we explore what might be affecting your sleep?`;
    } else {
      response = `Thank you for sharing that with me. I'm here to listen and support you in whatever way I can.\n\nEvery conversation we have helps me understand you better so I can provide more personalized support. Whether you're dealing with academic stress, relationship challenges, or just need someone to talk to, I'm here.\n\nWhat would be most helpful for you right now? We could:\n\n• Explore coping strategies\n• Practice mindfulness techniques\n• Talk through what's on your mind\n• Set some wellness goals\n\nWhat feels right for you?`;
    }

    return { response, newStressLevel, mood };
  };

  // Initialize with welcome message
  useEffect(() => {
    setMessages(mockInitialMessages);
  }, []);

  // Stress detection logic
  useEffect(() => {
    if (stressLevel === 'high' || stressLevel === 'moderate') {
      const timer = setTimeout(() => {
        setShowStressAlert(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stressLevel]);

  const handleSendMessage = (messageText) => {
    const userMessage = {
      id: Date.now(),
      content: messageText,
      isUser: true,
      timestamp: new Date(),
      stressLevel: stressLevel
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Update conversation context
    setConversationContext(prev => ({
      ...prev,
      messageCount: prev?.messageCount + 1,
      stressIndicators: messageText?.toLowerCase()?.includes('stress') ? 
        [...prev?.stressIndicators, messageText] : prev?.stressIndicators
    }));

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = getAIResponse(messageText, stressLevel);
      
      const aiMessage = {
        id: Date.now() + 1,
        content: aiResponse?.response,
        isUser: false,
        timestamp: new Date(),
        stressLevel: aiResponse?.newStressLevel
      };

      setMessages(prev => [...prev, aiMessage]);
      setStressLevel(aiResponse?.newStressLevel);
      setAiMood(aiResponse?.mood);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickResponse = (responseText) => {
    handleSendMessage(responseText);
  };

  const handleClearHistory = () => {
    setMessages([mockInitialMessages?.[0]]);
    setStressLevel('normal');
    setAiMood('neutral');
    setShowStressAlert(false);
    setConversationContext({
      sessionStart: new Date(),
      messageCount: 0,
      stressIndicators: [],
      topics: []
    });
  };

  const handleStressAlertDismiss = () => {
    setShowStressAlert(false);
  };

  const handleGetStressSupport = () => {
    setShowStressAlert(false);
    navigate('/wellness-tools');
  };

  const handleActionSelect = (action) => {
    switch (action) {
      case 'crisis-support':
        // Simulate crisis support activation
        handleSendMessage("I need crisis support");
        break;
      case 'study-tips':
        handleSendMessage("Can you give me some study tips?");
        break;
      case 'emergency-resources':
        // In a real app, this would show emergency contacts
        alert('Emergency Resources:\n\nNational Suicide Prevention Lifeline: 988\nCrisis Text Line: Text HOME to 741741\nEmergency Services: 911');
        break;
      default:
        break;
    }
  };

  const handleEmergencyCall = () => {
    alert('Emergency Helpline: 988\n\nThis would connect you to the National Suicide Prevention Lifeline in a real application.');
  };

  const handleCounselorChat = () => {
    alert('Connecting to counselor chat...\n\nThis would open a live chat with a licensed counselor in a real application.');
  };

  const handleCrisisResources = () => {
    navigate('/wellness-tools');
  };

  const handleViewAnalytics = () => {
    navigate('/analytics-dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Stress Alert Notification */}
      <StressAlertNotification
        isVisible={showStressAlert}
        stressLevel={stressLevel}
        onDismiss={handleStressAlertDismiss}
        onGetSupport={handleGetStressSupport}
      />
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={12}
        wellnessPoints={340}
        todayCompleted={true}
        onViewDetails={handleViewAnalytics}
      />
      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* AI Avatar and Info Panel */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg shadow-sm elevation-1 sticky top-24">
              <AIAvatar
                mood={aiMood}
                isThinking={isTyping}
                stressLevel={stressLevel}
              />
              
              <div className="p-4 border-t border-border">
                <h3 className="font-semibold text-sm text-foreground mb-2">Session Info</h3>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Messages:</span>
                    <span className="font-medium">{conversationContext?.messageCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">
                      {Math.floor((Date.now() - conversationContext?.sessionStart) / 60000)}m
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stress Level:</span>
                    <span className={`font-medium capitalize ${
                      stressLevel === 'high' ? 'text-error' :
                      stressLevel === 'moderate'? 'text-warning' : 'text-success'
                    }`}>
                      {stressLevel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Chat Interface */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-lg shadow-sm elevation-1 h-[calc(100vh-200px)] flex flex-col">
              {/* Stress Detection Alert */}
              <StressDetectionAlert
                stressLevel={stressLevel}
                isVisible={showStressAlert}
                onDismiss={handleStressAlertDismiss}
                onGetHelp={handleGetStressSupport}
              />

              {/* Conversation History */}
              <ConversationHistory
                messages={messages}
                isTyping={isTyping}
                stressLevel={stressLevel}
                onClearHistory={handleClearHistory}
              />

              {/* Quick Response Chips */}
              {messages?.length <= 2 && (
                <div className="p-4 border-t border-border bg-muted/20">
                  <QuickResponseChips
                    onChipSelect={handleQuickResponse}
                    disabled={isTyping}
                  />
                </div>
              )}

              {/* Suggested Actions */}
              {messages?.length > 3 && (
                <SuggestedActions
                  stressLevel={stressLevel}
                  onActionSelect={handleActionSelect}
                />
              )}

              {/* Chat Input */}
              <ChatInput
                onSendMessage={handleSendMessage}
                disabled={isTyping}
                placeholder={
                  stressLevel === 'high' ? "I'm here to help you through this..." :
                  stressLevel === 'moderate'? "Tell me more about how you're feeling..." : "Share what's on your mind..."
                }
              />
            </div>
          </div>
        </div>
      </div>
      {/* Crisis Support Button */}
      <CrisisSupportButton
        onEmergencyCall={handleEmergencyCall}
        onCounselorChat={handleCounselorChat}
        onCrisisResources={handleCrisisResources}
      />
    </div>
  );
};

export default AIChatbot;