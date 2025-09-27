import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInput = ({ onTranscription, disabled = false }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  const recognitionRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    // Check for browser support
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setError('Voice input is not supported in this browser');
      return;
    }

    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => {
      setIsRecording(true);
      setError('');
      startAudioAnimation();
    };

    recognitionRef.current.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event?.resultIndex; i < event?.results?.length; i++) {
        const transcript = event?.results?.[i]?.[0]?.transcript;
        if (event?.results?.[i]?.isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      setTranscript(finalTranscript + interimTranscript);
    };

    recognitionRef.current.onend = () => {
      setIsRecording(false);
      setIsProcessing(false);
      stopAudioAnimation();
      
      if (transcript?.trim()) {
        onTranscription(transcript?.trim());
        setTranscript('');
      }
    };

    recognitionRef.current.onerror = (event) => {
      setIsRecording(false);
      setIsProcessing(false);
      stopAudioAnimation();
      
      switch (event?.error) {
        case 'no-speech': setError('No speech detected. Please try again.');
          break;
        case 'audio-capture': setError('Microphone access denied. Please check permissions.');
          break;
        case 'not-allowed': setError('Microphone permission denied.');
          break;
        default:
          setError('Voice recognition error. Please try again.');
      }
    };

    return () => {
      if (recognitionRef?.current) {
        recognitionRef?.current?.stop();
      }
      stopAudioAnimation();
    };
  }, [transcript, onTranscription]);

  const startAudioAnimation = () => {
    const animate = () => {
      setAudioLevel(Math.random() * 100);
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
  };

  const stopAudioAnimation = () => {
    if (animationRef?.current) {
      cancelAnimationFrame(animationRef?.current);
    }
    setAudioLevel(0);
  };

  const startRecording = () => {
    if (disabled || !recognitionRef?.current) return;
    
    setError('');
    setTranscript('');
    recognitionRef?.current?.start();
  };

  const stopRecording = () => {
    if (recognitionRef?.current && isRecording) {
      setIsProcessing(true);
      recognitionRef?.current?.stop();
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="w-full">
      {/* Voice Input Button */}
      <div className="flex flex-col items-center space-y-4">
        <motion.div
          className="relative"
          whileHover={{ scale: disabled ? 1 : 1.05 }}
          whileTap={{ scale: disabled ? 1 : 0.95 }}
        >
          <Button
            variant={isRecording ? "destructive" : "outline"}
            size="icon"
            onClick={toggleRecording}
            disabled={disabled || isProcessing}
            className={`w-16 h-16 rounded-full relative overflow-hidden ${
              isRecording ? 'animate-pulse' : ''
            }`}
          >
            <Icon 
              name={isRecording ? "Square" : "Mic"} 
              size={24} 
            />
          </Button>

          {/* Audio Level Indicator */}
          <AnimatePresence>
            {isRecording && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 rounded-full border-4 border-primary/30"
                style={{
                  transform: `scale(${1 + (audioLevel / 200)})`
                }}
              />
            )}
          </AnimatePresence>

          {/* Processing Indicator */}
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-primary/20 rounded-full flex items-center justify-center"
            >
              <Icon name="Loader2" size={20} className="animate-spin text-primary" />
            </motion.div>
          )}
        </motion.div>

        {/* Status Text */}
        <div className="text-center">
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <p className="text-sm font-medium text-primary">Recording...</p>
              <p className="text-xs text-muted-foreground">Tap the button to stop</p>
            </motion.div>
          )}

          {isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <p className="text-sm font-medium text-secondary">Processing...</p>
              <p className="text-xs text-muted-foreground">Converting speech to text</p>
            </motion.div>
          )}

          {!isRecording && !isProcessing && !error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <p className="text-sm font-medium text-foreground">Voice Input</p>
              <p className="text-xs text-muted-foreground">Tap to record your mood</p>
            </motion.div>
          )}
        </div>

        {/* Live Transcript */}
        <AnimatePresence>
          {transcript && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full max-w-md p-4 bg-muted/50 border border-border rounded-lg"
            >
              <div className="flex items-start space-x-2">
                <Icon name="MessageSquare" size={16} className="text-primary mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground mb-1">Live Transcript:</p>
                  <p className="text-sm text-muted-foreground italic">"{transcript}"</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full max-w-md p-3 bg-error/10 border border-error/20 rounded-lg"
            >
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error flex-shrink-0" />
                <p className="text-sm text-error">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Browser Support Warning */}
        {!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md p-3 bg-warning/10 border border-warning/20 rounded-lg"
          >
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning flex-shrink-0" />
              <p className="text-sm text-warning">Voice input not supported in this browser</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default VoiceInput;