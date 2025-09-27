import React, { useState, useEffect } from 'react';

import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import StressAlertNotification from '../../components/ui/StressAlertNotification';
import CrisisSupportButton from '../../components/ui/CrisisSupportButton';
import WellnessStreakIndicator from '../../components/ui/WellnessStreakIndicator';

// Import components
import ForumCategories from './components/ForumCategories';
import DiscussionThread from './components/DiscussionThread';
import ForumSearch from './components/ForumSearch';
import NewPostForm from './components/NewPostForm';
import PeerBuddyMatching from './components/PeerBuddyMatching';

const CommunityForum = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchFilters, setSearchFilters] = useState([]);
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [showBuddyMatching, setShowBuddyMatching] = useState(false);
  const [showStressAlert, setShowStressAlert] = useState(false);
  const [discussions, setDiscussions] = useState([]);

  // Mock data for forum categories
  const forumCategories = [
    {
      id: 'all',
      name: 'All Discussions',
      description: 'Browse all community discussions',
      icon: 'MessageSquare',
      postCount: 1247,
      recentActivity: {
        title: 'Tips for managing exam stress',
        timeAgo: '5m ago'
      }
    },
    {
      id: 'academic-stress',
      name: 'Academic Stress',
      description: 'Study pressure, exams, deadlines',
      icon: 'BookOpen',
      postCount: 423,
      recentActivity: {
        title: 'How to handle multiple deadlines',
        timeAgo: '12m ago'
      }
    },
    {
      id: 'anxiety-support',
      name: 'Anxiety Support',
      description: 'Social anxiety, panic attacks, coping',
      icon: 'Heart',
      postCount: 356,
      recentActivity: {
        title: 'Breathing exercises that actually work',
        timeAgo: '18m ago'
      }
    },
    {
      id: 'study-tips',
      name: 'Study Tips',
      description: 'Productivity, focus, learning strategies',
      icon: 'Brain',
      postCount: 289,
      recentActivity: {
        title: 'Pomodoro technique variations',
        timeAgo: '25m ago'
      }
    },
    {
      id: 'wellness-general',
      name: 'General Wellness',
      description: 'Sleep, exercise, nutrition, lifestyle',
      icon: 'Sparkles',
      postCount: 179,
      recentActivity: {
        title: 'Morning routine for better mood',
        timeAgo: '1h ago'
      }
    }
  ];

  // Mock data for discussions
  const mockDiscussions = [
    {
      id: 1,
      title: "How do you deal with overwhelming exam anxiety?",
      content: `I'm a junior in college and I've been struggling with severe anxiety during exams. It's gotten to the point where I can't sleep the night before and sometimes I even skip exams because I'm too anxious to show up.\n\nI've tried some breathing exercises and meditation apps, but when the anxiety hits, it feels like nothing works. Has anyone else experienced this? What strategies have helped you get through it?\n\nI'm especially looking for advice on how to manage the physical symptoms - the racing heart, sweating, and nausea that comes with it. Any tips would be really appreciated.`,
      author: "StudentInNeed",
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      category: "anxiety-support",
      tags: ["exam-anxiety", "coping-strategies", "physical-symptoms"],
      upvotes: 24,
      replies: 18,
      views: 156,
      isUpvoted: false,
      isAnonymous: false,
      badges: ["First Post"]
    },
    {
      id: 2,
      title: "Study group success story - we\'re all improving together!",
      content: `Just wanted to share something positive that's been working for our group. We started a study group at the beginning of the semester with 5 people from different majors.\n\nWhat makes it special is that we don't just study together - we also check in on each other's mental health. We start each session with a quick mood check and end with gratitude sharing.\n\nOur grades have improved, but more importantly, we all feel less isolated and stressed. If you're thinking about joining or starting a study group, I highly recommend adding the wellness component!`,
      author: "StudyBuddyLeader",
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      category: "study-tips",
      tags: ["study-groups", "peer-support", "success-story"],
      upvotes: 42,
      replies: 12,
      views: 203,
      isUpvoted: true,
      isAnonymous: false,
      badges: ["Helpful", "Community Leader"]
    },
    {
      id: 3,
      title: "Anonymous: Struggling with social anxiety in class",
      content: `I can't bring myself to participate in class discussions or ask questions, even when I'm confused. The thought of everyone looking at me makes my heart race.\n\nIt's affecting my grades because participation is part of the grade in most of my classes. I know the material, but I just freeze up when it comes to speaking.\n\nHas anyone found ways to gradually build confidence in classroom settings? I'm open to any suggestions, even small steps I can take.`,
      author: "Anonymous User",
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      category: "anxiety-support",
      tags: ["social-anxiety", "classroom-participation", "confidence"],
      upvotes: 31,
      replies: 25,
      views: 189,
      isUpvoted: false,
      isAnonymous: true,
      badges: []
    },
    {
      id: 4,
      title: "The 5-4-3-2-1 grounding technique saved my semester",
      content: `I learned this technique from our campus counseling center and it's been a game-changer for managing panic attacks during stressful periods.\n\nWhen you feel overwhelmed:\n• 5 things you can see\n• 4 things you can touch\n• 3 things you can hear\n• 2 things you can smell\n• 1 thing you can taste\n\nIt sounds simple, but it really helps bring you back to the present moment. I use it before exams, presentations, and even just when I'm feeling generally anxious.\n\nAnyone else have grounding techniques that work for them?`,
      author: "MindfulStudent",
      timestamp: new Date(Date.now() - 10800000), // 3 hours ago
      category: "wellness-general",
      tags: ["grounding-techniques", "panic-attacks", "mindfulness"],
      upvotes: 67,
      replies: 34,
      views: 298,
      isUpvoted: true,
      isAnonymous: false,
      badges: ["Helpful", "Experienced"]
    },
    {
      id: 5,
      title: "Time management when you have ADHD - what works?",
      content: `Traditional time management advice doesn't always work when you have ADHD. I've been experimenting with different approaches and wanted to share what's been helping me:\n\n1. Time blocking with buffer time between tasks\n2. Using body doubling (studying with someone else, even virtually)\n3. Breaking large tasks into tiny, specific steps\n4. Setting multiple alarms instead of relying on memory\n\nI'm still struggling with consistency though. What strategies have worked for other neurodivergent students?`,
      author: "ADHDBrainHacks",
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      category: "study-tips",
      tags: ["adhd", "time-management", "neurodivergent", "productivity"],
      upvotes: 38,
      replies: 22,
      views: 167,
      isUpvoted: false,
      isAnonymous: false,
      badges: ["Resourceful"]
    }
  ];

  useEffect(() => {
    setDiscussions(mockDiscussions);
    
    // Simulate stress detection after 3 seconds
    const timer = setTimeout(() => {
      setShowStressAlert(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      setDiscussions(mockDiscussions);
    } else {
      let filtered = mockDiscussions?.filter(discussion => 
        discussion?.category === categoryId
      );
      setDiscussions(filtered);
    }
  };

  const handleSearch = (query) => {
    if (!query?.trim()) {
      setDiscussions(mockDiscussions);
      return;
    }

    let filtered = mockDiscussions?.filter(discussion =>
      discussion?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
      discussion?.content?.toLowerCase()?.includes(query?.toLowerCase()) ||
      discussion?.tags?.some(tag => tag?.toLowerCase()?.includes(query?.toLowerCase()))
    );
    setDiscussions(filtered);
  };

  const handleFilterChange = (filters) => {
    setSearchFilters(filters);
    let filtered = [...mockDiscussions];

    if (filters?.includes('recent')) {
      filtered?.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }
    if (filters?.includes('popular')) {
      filtered?.sort((a, b) => b?.upvotes - a?.upvotes);
    }
    if (filters?.includes('unanswered')) {
      filtered = filtered?.filter(discussion => discussion?.replies === 0);
    }

    setDiscussions(filtered);
  };

  const handleUpvote = (discussionId) => {
    setDiscussions(prev => prev?.map(discussion => {
      if (discussion?.id === discussionId) {
        return {
          ...discussion,
          isUpvoted: !discussion?.isUpvoted,
          upvotes: discussion?.isUpvoted ? discussion?.upvotes - 1 : discussion?.upvotes + 1
        };
      }
      return discussion;
    }));
  };

  const handleReply = (discussionId, replyText) => {
    setDiscussions(prev => prev?.map(discussion => {
      if (discussion?.id === discussionId) {
        return {
          ...discussion,
          replies: discussion?.replies + 1
        };
      }
      return discussion;
    }));
  };

  const handleReport = (discussionId) => {
    alert('Thank you for reporting. Our moderation team will review this content.');
  };

  const handleNewPost = (postData) => {
    const newPost = {
      id: discussions?.length + 1,
      ...postData,
      author: postData?.isAnonymous ? "Anonymous User" : "Current User",
      upvotes: 0,
      replies: 0,
      views: 1,
      isUpvoted: false,
      badges: ["New Member"]
    };
    
    setDiscussions(prev => [newPost, ...prev]);
  };

  const handleBuddyConnect = (buddy) => {
    alert(`Connection request sent to ${buddy?.name}! They'll be notified and can accept your request.`);
  };

  const handleEmergencyCall = () => {
    alert('Connecting to Crisis Helpline: 988 (Suicide & Crisis Lifeline)');
  };

  const handleCounselorChat = () => {
    alert('Redirecting to counselor chat...');
  };

  const handleCrisisResources = () => {
    alert('Opening crisis resources and emergency contacts...');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Wellness Streak Indicator */}
      <WellnessStreakIndicator
        currentStreak={12}
        wellnessPoints={340}
        todayCompleted={true}
        onViewDetails={() => window.location.href = '/analytics-dashboard'}
      />
      {/* Stress Alert Notification */}
      <StressAlertNotification
        isVisible={showStressAlert}
        stressLevel="moderate"
        onDismiss={() => setShowStressAlert(false)}
        onGetSupport={() => {
          setShowStressAlert(false);
          window.location.href = '/wellness-tools';
        }}
      />
      {/* Crisis Support Button */}
      <CrisisSupportButton
        onEmergencyCall={handleEmergencyCall}
        onCounselorChat={handleCounselorChat}
        onCrisisResources={handleCrisisResources}
      />
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Community Forum</h1>
              <p className="text-muted-foreground">
                Connect with peers, share experiences, and find support in our safe community space
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowBuddyMatching(true)}
                iconName="Users"
                iconPosition="left"
                iconSize={16}
              >
                Find Buddy
              </Button>
              <Button
                variant="primary"
                onClick={() => setShowNewPostForm(true)}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                New Discussion
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-1">1,247</div>
              <div className="text-sm text-muted-foreground">Total Discussions</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl font-bold text-secondary mb-1">3,892</div>
              <div className="text-sm text-muted-foreground">Community Members</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl font-bold text-success mb-1">156</div>
              <div className="text-sm text-muted-foreground">Active Today</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Forum Categories */}
            <ForumCategories
              categories={forumCategories}
              selectedCategory={selectedCategory}
              onCategorySelect={handleCategorySelect}
            />

            {/* Community Guidelines */}
            <div className="bg-card rounded-lg border border-border p-6 elevation-1">
              <h3 className="font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Shield" size={18} className="mr-2 text-primary" />
                Community Guidelines
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Be respectful and supportive</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Share experiences constructively</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Respect privacy and anonymity</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="X" size={14} className="text-error mt-0.5 flex-shrink-0" />
                  <span>No medical advice or diagnosis</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-4 w-full text-primary"
              >
                Read Full Guidelines
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <ForumSearch
              onSearch={handleSearch}
              onFilterChange={handleFilterChange}
              activeFilters={searchFilters}
            />

            {/* Discussion Threads */}
            <div className="space-y-6">
              {discussions?.length > 0 ? (
                discussions?.map((discussion) => (
                  <DiscussionThread
                    key={discussion?.id}
                    thread={discussion}
                    onUpvote={handleUpvote}
                    onReply={handleReply}
                    onReport={handleReport}
                  />
                ))
              ) : (
                <div className="bg-card rounded-lg border border-border p-12 text-center">
                  <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No discussions found</h3>
                  <p className="text-muted-foreground mb-6">
                    Be the first to start a conversation in this category
                  </p>
                  <Button
                    variant="primary"
                    onClick={() => setShowNewPostForm(true)}
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Start Discussion
                  </Button>
                </div>
              )}
            </div>

            {/* Load More */}
            {discussions?.length > 0 && (
              <div className="text-center pt-8">
                <Button
                  variant="outline"
                  iconName="ChevronDown"
                  iconPosition="right"
                >
                  Load More Discussions
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modals */}
      <NewPostForm
        isVisible={showNewPostForm}
        onClose={() => setShowNewPostForm(false)}
        onSubmit={handleNewPost}
        categories={forumCategories?.filter(cat => cat?.id !== 'all')}
      />
      <PeerBuddyMatching
        isVisible={showBuddyMatching}
        onClose={() => setShowBuddyMatching(false)}
        onConnect={handleBuddyConnect}
      />
    </div>
  );
};

export default CommunityForum;