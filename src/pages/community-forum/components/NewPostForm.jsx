import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const NewPostForm = ({ isVisible, onClose, onSubmit, categories }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    isAnonymous: false,
    allowComments: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!formData?.title?.trim() || !formData?.content?.trim() || !formData?.category) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        tags: formData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(Boolean),
        timestamp: new Date()?.toISOString(),
      });
      
      // Reset form
      setFormData({
        title: '',
        content: '',
        category: '',
        tags: '',
        isAnonymous: false,
        allowComments: true,
      });
      onClose();
    } catch (error) {
      console.error('Error submitting post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-card rounded-lg border border-border shadow-lg elevation-3 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Edit3" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Start New Discussion</h2>
              <p className="text-sm text-muted-foreground">Share your thoughts with the community</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <Input
            label="Discussion Title"
            type="text"
            placeholder="What would you like to discuss?"
            value={formData?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            required
            className="mb-4"
          />

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Category</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {categories?.map((category) => (
                <button
                  key={category?.id}
                  type="button"
                  onClick={() => handleInputChange('category', category?.id)}
                  className={`p-3 rounded-lg border transition-all duration-200 text-left ${
                    formData?.category === category?.id
                      ? 'border-primary bg-primary/10 text-primary' :'border-border bg-muted/50 text-foreground hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon name={category?.icon} size={16} />
                    <span className="text-sm font-medium">{category?.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Your Message</label>
            <textarea
              value={formData?.content}
              onChange={(e) => handleInputChange('content', e?.target?.value)}
              placeholder="Share your thoughts, experiences, or questions. Remember to be supportive and respectful."
              className="w-full p-4 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground bg-background"
              rows={6}
              required
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Minimum 10 characters</span>
              <span>{formData?.content?.length}/2000</span>
            </div>
          </div>

          {/* Tags */}
          <Input
            label="Tags (optional)"
            type="text"
            placeholder="anxiety, study-tips, support (comma separated)"
            value={formData?.tags}
            onChange={(e) => handleInputChange('tags', e?.target?.value)}
            description="Add relevant tags to help others find your discussion"
          />

          {/* Options */}
          <div className="space-y-4 pt-4 border-t border-border">
            <Checkbox
              label="Post anonymously"
              description="Your username will be hidden from other users"
              checked={formData?.isAnonymous}
              onChange={(e) => handleInputChange('isAnonymous', e?.target?.checked)}
            />
            
            <Checkbox
              label="Allow comments and replies"
              description="Other users can respond to your discussion"
              checked={formData?.allowComments}
              onChange={(e) => handleInputChange('allowComments', e?.target?.checked)}
            />
          </div>

          {/* Community Guidelines */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={18} className="text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-2">Community Guidelines</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Be respectful and supportive to all community members</li>
                  <li>• No personal attacks, harassment, or discriminatory language</li>
                  <li>• Share experiences constructively and avoid giving medical advice</li>
                  <li>• Report inappropriate content to help maintain a safe space</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center space-x-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                iconName="Eye"
                iconSize={16}
                className="text-muted-foreground"
              >
                Preview
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                iconName="Save"
                iconSize={16}
                className="text-muted-foreground"
              >
                Save Draft
              </Button>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                iconName="Send"
                iconPosition="left"
                iconSize={16}
                disabled={!formData?.title?.trim() || !formData?.content?.trim() || !formData?.category}
              >
                Post Discussion
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPostForm;