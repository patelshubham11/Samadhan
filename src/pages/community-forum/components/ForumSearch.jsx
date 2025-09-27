import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const ForumSearch = ({ onSearch, onFilterChange, activeFilters }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filterOptions = [
    { id: 'recent', label: 'Most Recent', icon: 'Clock' },
    { id: 'popular', label: 'Most Popular', icon: 'TrendingUp' },
    { id: 'unanswered', label: 'Unanswered', icon: 'HelpCircle' },
    { id: 'solved', label: 'Solved', icon: 'CheckCircle' },
  ];

  const trendingTopics = [
    { id: 1, tag: 'exam-anxiety', count: 45 },
    { id: 2, tag: 'study-tips', count: 38 },
    { id: 3, tag: 'sleep-issues', count: 32 },
    { id: 4, tag: 'social-anxiety', count: 28 },
    { id: 5, tag: 'time-management', count: 25 },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    onSearch(searchQuery);
  };

  const handleFilterToggle = (filterId) => {
    const newFilters = activeFilters?.includes(filterId)
      ? activeFilters?.filter(f => f !== filterId)
      : [...activeFilters, filterId];
    onFilterChange(newFilters);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="bg-card rounded-lg border border-border p-4 elevation-1">
        <form onSubmit={handleSearch} className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Icon 
              name="Search" 
              size={18} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              placeholder="Search discussions, topics, or keywords..."
              className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            size="default"
            iconName="Search"
            iconSize={16}
            className="px-6"
          >
            Search
          </Button>
        </form>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between mt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            iconName="Filter"
            iconPosition="left"
            iconSize={16}
            className="text-muted-foreground"
          >
            Filters {activeFilters?.length > 0 && `(${activeFilters?.length})`}
          </Button>
          
          {activeFilters?.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onFilterChange([])}
              className="text-muted-foreground hover:text-error"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {filterOptions?.map((filter) => (
                <Button
                  key={filter?.id}
                  variant={activeFilters?.includes(filter?.id) ? "primary" : "outline"}
                  size="sm"
                  onClick={() => handleFilterToggle(filter?.id)}
                  iconName={filter?.icon}
                  iconPosition="left"
                  iconSize={14}
                  className="justify-start"
                >
                  {filter?.label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Trending Topics */}
      <div className="bg-card rounded-lg border border-border p-4 elevation-1">
        <h3 className="font-semibold text-foreground mb-3 flex items-center">
          <Icon name="TrendingUp" size={18} className="mr-2 text-accent" />
          Trending Topics
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {trendingTopics?.map((topic) => (
            <button
              key={topic?.id}
              onClick={() => onSearch(`#${topic?.tag}`)}
              className="flex items-center space-x-2 px-3 py-2 bg-muted/50 hover:bg-muted rounded-full transition-colors floating-interaction"
            >
              <span className="text-sm font-medium text-foreground">#{topic?.tag}</span>
              <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded-full">
                {topic?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-4 elevation-1">
        <h3 className="font-semibold text-foreground mb-3 flex items-center">
          <Icon name="Zap" size={18} className="mr-2 text-primary" />
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Start Discussion
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Users"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Find Buddy
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="BookOpen"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Guidelines
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ForumSearch;