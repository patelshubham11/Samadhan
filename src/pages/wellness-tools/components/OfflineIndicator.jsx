import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OfflineIndicator = ({ onSyncData }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState('synced'); // 'synced', 'pending', 'syncing', 'error'
  const [offlineData, setOfflineData] = useState({
    sessions: 3,
    points: 25,
    lastSync: new Date(Date.now() - 300000) // 5 minutes ago
  });

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (syncStatus === 'pending') {
        handleSync();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus('pending');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncStatus]);

  const handleSync = async () => {
    setSyncStatus('syncing');
    try {
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSyncStatus('synced');
      setOfflineData(prev => ({ ...prev, lastSync: new Date() }));
      onSyncData?.();
    } catch (error) {
      setSyncStatus('error');
    }
  };

  const formatLastSync = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000 / 60); // minutes
    
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return date?.toLocaleDateString();
  };

  const getSyncStatusConfig = () => {
    switch (syncStatus) {
      case 'synced':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/10',
          message: 'All data synced',
          showButton: false
        };
      case 'pending':
        return {
          icon: 'Clock',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          message: 'Sync pending',
          showButton: isOnline
        };
      case 'syncing':
        return {
          icon: 'RefreshCw',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          message: 'Syncing...',
          showButton: false
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          message: 'Sync failed',
          showButton: true
        };
      default:
        return {
          icon: 'Wifi',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          message: 'Unknown status',
          showButton: false
        };
    }
  };

  const statusConfig = getSyncStatusConfig();

  return (
    <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 ${statusConfig?.bgColor} rounded-full flex items-center justify-center`}>
            <Icon 
              name={statusConfig?.icon} 
              size={20} 
              className={`${statusConfig?.color} ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} 
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Sync Status</h3>
            <p className="text-sm text-muted-foreground">{statusConfig?.message}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success' : 'bg-error'}`}></div>
          <span className="text-xs text-muted-foreground">
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>
      {/* Offline Data Summary */}
      {!isOnline && (
        <div className="bg-muted/50 rounded-lg p-4 mb-4">
          <h4 className="font-semibold text-foreground mb-3">Offline Activity</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-xl font-bold text-primary">{offlineData?.sessions}</div>
              <div className="text-xs text-muted-foreground">Sessions Stored</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-accent">{offlineData?.points}</div>
              <div className="text-xs text-muted-foreground">Points Pending</div>
            </div>
          </div>
        </div>
      )}
      {/* Sync Information */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last sync:</span>
          <span className="text-foreground">{formatLastSync(offlineData?.lastSync)}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Connection:</span>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success animate-pulse' : 'bg-error'}`}></div>
            <span className={`text-foreground ${isOnline ? 'text-success' : 'text-error'}`}>
              {isOnline ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        {statusConfig?.showButton && (
          <Button
            variant={syncStatus === 'error' ? 'destructive' : 'default'}
            size="sm"
            fullWidth
            onClick={handleSync}
            iconName="RefreshCw"
            iconPosition="left"
            disabled={syncStatus === 'syncing'}
            className="floating-interaction mt-4"
          >
            {syncStatus === 'error' ? 'Retry Sync' : 'Sync Now'}
          </Button>
        )}
      </div>
      {/* Offline Features Available */}
      {!isOnline && (
        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="font-semibold text-foreground mb-2">Available Offline</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span>Breathing exercises</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span>Downloaded meditations</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span>Offline music playlists</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="X" size={14} className="text-error" />
              <span>Community features</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfflineIndicator;