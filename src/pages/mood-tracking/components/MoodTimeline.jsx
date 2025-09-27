import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MoodTimeline = ({ onEditEntry, disabled = false }) => {
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [filter, setFilter] = useState('all'); // all, week, month

  // Mock mood entries data
  const moodEntries = [
    {
      id: 1,
      date: new Date('2025-01-26'),
      mood: 8,
      emoji: '😊',
      title: 'Great day at university!',
      description: `Had an amazing day today! Aced my psychology exam and felt really confident about the material. The study group session yesterday really paid off.\n\nMet up with friends for lunch and we had such good conversations. Feeling grateful for the support system I have here.`,
      context: {
        sleep: 'good',
        energy: 'high',
        stress: ['academic'],
        activities: ['study', 'social']
      },
      correlations: {
        academic: 9,
        productivity: 8,
        social: 9,
        physical: 7
      },
      wellnessPoints: 25,
      tags: ['exam', 'friends', 'confident']
    },
    {
      id: 2,
      date: new Date('2025-01-25'),
      mood: 6,
      emoji: '😐',
      title: 'Feeling neutral today',
      description: `Today was pretty average. Attended all my classes but felt a bit disconnected. The weather was gloomy which didn't help my mood.\n\nSpent most of the evening studying for tomorrow's exam. Feeling prepared but also a bit anxious.`,
      context: {
        sleep: 'fair',
        energy: 'moderate',
        stress: ['academic', 'social'],
        activities: ['study', 'relax']
      },
      correlations: {
        academic: 6,
        productivity: 7,
        social: 5,
        physical: 6
      },
      wellnessPoints: 15,
      tags: ['neutral', 'studying', 'weather']
    },
    {
      id: 3,
      date: new Date('2025-01-24'),
      mood: 4,
      emoji: '😞',
      title: 'Struggling with stress',
      description: `Had a tough day dealing with multiple assignment deadlines. Feeling overwhelmed and a bit burnt out.\n\nDidn't sleep well last night which made everything feel harder. Need to work on better time management and self-care.`,
      context: {
        sleep: 'poor',energy: 'low',
        stress: ['academic', 'financial'],
        activities: ['study', 'work']
      },
      correlations: {
        academic: 4,
        productivity: 3,
        social: 4,
        physical: 3
      },
      wellnessPoints: 10,
      tags: ['stressed', 'overwhelmed', 'deadlines']
    },
    {
      id: 4,
      date: new Date('2025-01-23'),mood: 7,emoji: '😄',title: 'Good productive day',
      description: `Managed to get a lot done today! Finished two assignments and even had time for a workout. Feeling accomplished and energized.`,
      context: {
        sleep: 'good',energy: 'high',
        stress: [],
        activities: ['study', 'exercise', 'relax']
      },
      correlations: {
        academic: 8,
        productivity: 9,
        social: 6,
        physical: 8
      },
      wellnessPoints: 20,
      tags: ['productive', 'accomplished', 'workout']
    },
    {
      id: 5,
      date: new Date('2025-01-22'),mood: 5,emoji: '🙂',title: 'Okay day, mixed feelings',
      description: `Today was a mix of good and challenging moments. Had a great conversation with my professor about my research project, but also received some feedback that requires more work.`,
      context: {
        sleep: 'good',energy: 'moderate',
        stress: ['academic'],
        activities: ['study', 'social']
      },
      correlations: {
        academic: 6,
        productivity: 5,
        social: 7,
        physical: 5
      },
      wellnessPoints: 12,
      tags: ['mixed', 'feedback', 'research']
    }
  ];

  const getMoodColor = (mood) => {
    if (mood <= 3) return 'text-red-500 bg-red-50 border-red-200';
    if (mood <= 5) return 'text-orange-500 bg-orange-50 border-orange-200';
    if (mood <= 7) return 'text-yellow-500 bg-yellow-50 border-yellow-200';
    return 'text-green-500 bg-green-50 border-green-200';
  };

  const formatDate = (date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday?.setDate(yesterday?.getDate() - 1);

    if (date?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (date?.toDateString() === yesterday?.toDateString()) {
      return 'Yesterday';
    } else {
      return date?.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getFilteredEntries = () => {
    const now = new Date();
    switch (filter) {
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return moodEntries?.filter(entry => entry?.date >= weekAgo);
      case 'month':
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return moodEntries?.filter(entry => entry?.date >= monthAgo);
      default:
        return moodEntries;
    }
  };

  const toggleExpanded = (entryId) => {
    setExpandedEntry(expandedEntry === entryId ? null : entryId);
  };

  const filteredEntries = getFilteredEntries();

  return (
    <div className="w-full space-y-4">
      {/* Header and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Mood History</h3>
          <p className="text-sm text-muted-foreground">
            {filteredEntries?.length} entries found
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {['all', 'week', 'month']?.map((filterOption) => (
            <Button
              key={filterOption}
              variant={filter === filterOption ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(filterOption)}
              className="capitalize"
            >
              {filterOption === 'all' ? 'All Time' : `Past ${filterOption}`}
            </Button>
          ))}
        </div>
      </div>
      {/* Timeline */}
      <div className="space-y-4">
        {filteredEntries?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h4 className="text-lg font-medium text-foreground mb-2">No entries found</h4>
            <p className="text-muted-foreground">
              {filter === 'all' ?'Start tracking your mood to see your history here'
                : `No mood entries in the past ${filter}`
              }
            </p>
          </motion.div>
        ) : (
          filteredEntries?.map((entry, index) => (
            <motion.div
              key={entry?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Line */}
              {index < filteredEntries?.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-8 bg-border" />
              )}

              {/* Entry Card */}
              <div className="flex space-x-4">
                {/* Mood Indicator */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center text-2xl ${getMoodColor(entry?.mood)}`}>
                  {entry?.emoji}
                </div>

                {/* Entry Content */}
                <div className="flex-1 bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-foreground">{entry?.title}</h4>
                        <span className={`text-sm font-medium px-2 py-1 rounded-full ${getMoodColor(entry?.mood)}`}>
                          {entry?.mood}/10
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Icon name="Calendar" size={14} />
                          <span>{formatDate(entry?.date)}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Icon name="Star" size={14} />
                          <span>{entry?.wellnessPoints} pts</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(entry?.id)}
                        iconName={expandedEntry === entry?.id ? "ChevronUp" : "ChevronDown"}
                        iconSize={16}
                      >
                        {expandedEntry === entry?.id ? 'Less' : 'More'}
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditEntry(entry?.id)}
                        iconName="Edit2"
                        iconSize={16}
                        disabled={disabled}
                      />
                    </div>
                  </div>

                  {/* Preview Description */}
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {entry?.description?.split('\n')?.[0]}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {entry?.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedEntry === entry?.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-border pt-4 space-y-4"
                      >
                        {/* Full Description */}
                        <div>
                          <h5 className="font-medium text-foreground mb-2">Full Entry:</h5>
                          <p className="text-sm text-muted-foreground whitespace-pre-line">
                            {entry?.description}
                          </p>
                        </div>

                        {/* Context Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Context:</h5>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <p>Sleep: <span className="capitalize">{entry?.context?.sleep}</span></p>
                              <p>Energy: <span className="capitalize">{entry?.context?.energy}</span></p>
                              {entry?.context?.stress?.length > 0 && (
                                <p>Stress: {entry?.context?.stress?.join(', ')}</p>
                              )}
                              {entry?.context?.activities?.length > 0 && (
                                <p>Activities: {entry?.context?.activities?.join(', ')}</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-foreground mb-2">Correlations:</h5>
                            <div className="space-y-1 text-sm">
                              {Object.entries(entry?.correlations)?.map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-muted-foreground capitalize">{key}:</span>
                                  <span className={`font-medium ${
                                    value <= 3 ? 'text-red-500' :
                                    value <= 5 ? 'text-orange-500' :
                                    value <= 7 ? 'text-yellow-500' : 'text-green-500'
                                  }`}>
                                    {value}/10
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
      {/* Load More Button */}
      {filteredEntries?.length > 0 && filter === 'all' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center pt-4"
        >
          <Button
            variant="outline"
            onClick={() => {/* Load more entries */}}
            iconName="MoreHorizontal"
            iconPosition="left"
          >
            Load More Entries
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default MoodTimeline;