import React from 'react';
import Icon from '../../../components/AppIcon';

const ForumCategories = ({ categories, selectedCategory, onCategorySelect }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-1">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="Users" size={20} className="mr-2 text-primary" />
        Forum Categories
      </h2>
      <div className="space-y-2">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategorySelect(category?.id)}
            className={`w-full text-left p-4 rounded-lg transition-all duration-200 floating-interaction ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted/50 hover:bg-muted text-foreground'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  selectedCategory === category?.id ? 'bg-white/20' : 'bg-primary/10'
                }`}>
                  <Icon 
                    name={category?.icon} 
                    size={18} 
                    className={selectedCategory === category?.id ? 'text-white' : 'text-primary'} 
                  />
                </div>
                <div>
                  <h3 className="font-medium">{category?.name}</h3>
                  <p className={`text-sm ${
                    selectedCategory === category?.id ? 'text-white/80' : 'text-muted-foreground'
                  }`}>
                    {category?.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-semibold ${
                  selectedCategory === category?.id ? 'text-white' : 'text-foreground'
                }`}>
                  {category?.postCount}
                </div>
                <div className={`text-xs ${
                  selectedCategory === category?.id ? 'text-white/70' : 'text-muted-foreground'
                }`}>
                  posts
                </div>
              </div>
            </div>
            
            {category?.recentActivity && (
              <div className={`mt-3 pt-3 border-t ${
                selectedCategory === category?.id ? 'border-white/20' : 'border-border'
              }`}>
                <div className="flex items-center justify-between text-xs">
                  <span className={selectedCategory === category?.id ? 'text-white/80' : 'text-muted-foreground'}>
                    Latest: {category?.recentActivity?.title}
                  </span>
                  <span className={selectedCategory === category?.id ? 'text-white/70' : 'text-muted-foreground'}>
                    {category?.recentActivity?.timeAgo}
                  </span>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ForumCategories;