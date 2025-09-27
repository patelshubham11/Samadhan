import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FocusMusicPlayer = ({ onPlayTrack }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(75);
  const [selectedPlaylist, setSelectedPlaylist] = useState('focus');

  const playlists = {
    focus: {
      name: "Focus & Concentration",
      icon: "Target",
      color: "from-blue-400 to-blue-600",
      tracks: [
        {
          id: 1,
          title: "Deep Focus Flow",
          artist: "Ambient Collective",
          duration: "45:30",
          thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
          isPlaying: false
        },
        {
          id: 2,
          title: "Study Session",
          artist: "Lo-Fi Beats",
          duration: "60:00",
          thumbnail: "https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?w=300&h=300&fit=crop",
          isPlaying: false
        },
        {
          id: 3,
          title: "Productivity Boost",
          artist: "Nature Sounds",
          duration: "30:15",
          thumbnail: "https://images.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_1280.jpg?w=300&h=300&fit=crop",
          isPlaying: false
        }
      ]
    },
    relaxation: {
      name: "Relaxation & Calm",
      icon: "Waves",
      color: "from-green-400 to-green-600",
      tracks: [
        {
          id: 4,
          title: "Ocean Waves",
          artist: "Nature Collection",
          duration: "120:00",
          thumbnail: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=300&h=300&fit=crop",
          isPlaying: false
        },
        {
          id: 5,
          title: "Forest Rain",
          artist: "Ambient Nature",
          duration: "90:30",
          thumbnail: "https://images.pexels.com/photos/1671325/pexels-photo-1671325.jpeg?w=300&h=300&fit=crop",
          isPlaying: false
        }
      ]
    },
    whitenoise: {
      name: "White Noise",
      icon: "Volume2",
      color: "from-gray-400 to-gray-600",
      tracks: [
        {
          id: 6,
          title: "Pure White Noise",
          artist: "Sound Therapy",
          duration: "∞",
          thumbnail: "https://images.pixabay.com/photo/2017/01/18/16/46/wave-1990559_1280.jpg?w=300&h=300&fit=crop",
          isPlaying: false
        },
        {
          id: 7,
          title: "Pink Noise",
          artist: "Sleep Sounds",
          duration: "∞",
          thumbnail: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=300&fit=crop",
          isPlaying: false
        }
      ]
    }
  };

  const currentPlaylist = playlists?.[selectedPlaylist];

  useEffect(() => {
    let interval;
    if (isPlaying && currentTrack) {
      interval = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handlePlayPause = (track) => {
    if (currentTrack?.id === track?.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setCurrentTime(0);
      onPlayTrack(track);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleVolumeChange = (e) => {
    setVolume(e?.target?.value);
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 bg-gradient-to-br ${currentPlaylist?.color} rounded-full flex items-center justify-center`}>
            <Icon name={currentPlaylist?.icon} size={24} color="white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">Focus Music</h3>
            <p className="text-sm text-muted-foreground">Curated sounds for productivity</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">2.5h</div>
          <div className="text-xs text-muted-foreground">Listened today</div>
        </div>
      </div>
      {/* Playlist Selector */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {Object.entries(playlists)?.map(([key, playlist]) => (
          <Button
            key={key}
            variant={selectedPlaylist === key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedPlaylist(key)}
            iconName={playlist?.icon}
            iconPosition="left"
            className="floating-interaction whitespace-nowrap"
          >
            {playlist?.name}
          </Button>
        ))}
      </div>
      {/* Current Playing Track */}
      {currentTrack && (
        <div className="bg-muted/50 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={currentTrack?.thumbnail}
                alt={currentTrack?.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/assets/images/no_image.png';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground truncate">{currentTrack?.title}</h4>
              <p className="text-sm text-muted-foreground">{currentTrack?.artist}</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs text-muted-foreground">{formatTime(currentTime)}</span>
                <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(currentTime / 300) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{currentTrack?.duration}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePlayPause(currentTrack)}
                iconName={isPlaying ? "Pause" : "Play"}
                className="floating-interaction"
              />
              <Button
                variant="ghost"
                size="icon"
                iconName="SkipForward"
                className="floating-interaction"
              />
            </div>
          </div>

          {/* Volume Control */}
          <div className="flex items-center space-x-3 mt-4">
            <Icon name="Volume2" size={16} className="text-muted-foreground" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-1 bg-border rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${volume}%, var(--color-border) ${volume}%, var(--color-border) 100%)`
              }}
            />
            <span className="text-xs text-muted-foreground w-8">{volume}%</span>
          </div>
        </div>
      )}
      {/* Track List */}
      <div className="space-y-3 mb-6">
        {currentPlaylist?.tracks?.map((track) => (
          <div
            key={track?.id}
            className={`breathing-card p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
              currentTrack?.id === track?.id
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border hover:border-primary/50 hover:shadow-sm'
            }`}
            onClick={() => handlePlayPause(track)}
          >
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={track?.thumbnail}
                  alt={track?.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Icon 
                    name={currentTrack?.id === track?.id && isPlaying ? "Pause" : "Play"} 
                    size={16} 
                    color="white" 
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground truncate">{track?.title}</h4>
                <p className="text-sm text-muted-foreground">{track?.artist}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground">{track?.duration}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e?.stopPropagation();
                    handlePlayPause(track);
                  }}
                  iconName={currentTrack?.id === track?.id && isPlaying ? "Pause" : "Play"}
                  className="floating-interaction"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Headphones" size={16} className="text-accent" />
          <span>Best with headphones</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Download"
          iconPosition="left"
          className="text-primary"
        >
          Download Playlist
        </Button>
      </div>
    </div>
  );
};

export default FocusMusicPlayer;