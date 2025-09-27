import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInput = ({ onVoiceInput, disabled = false }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef(null);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const audioChunks = [];
      mediaRecorder.ondataavailable = (event) => {
        audioChunks?.push(event?.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        handleTranscription(audioBlob);
        stream?.getTracks()?.forEach(track => track?.stop());
      };

      mediaRecorder?.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Simulate audio level animation
      const levelInterval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 100);

      setTimeout(() => clearInterval(levelInterval), 30000);

    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef?.current && isRecording) {
      mediaRecorderRef?.current?.stop();
      setIsRecording(false);
      setIsTranscribing(true);
      clearInterval(timerRef?.current);
    }
  };

  const handleTranscription = async (audioBlob) => {
    // Simulate transcription process
    setTimeout(() => {
      const mockTranscriptions = [
        "I\'m feeling really stressed about my upcoming exams",
        "Can you help me with some relaxation techniques?",
        "I\'ve been having trouble sleeping lately",
        "I need some motivation to study for my finals",
        "I\'m feeling anxious about my presentation tomorrow"
      ];
      
      const randomTranscription = mockTranscriptions?.[Math.floor(Math.random() * mockTranscriptions?.length)];
      onVoiceInput(randomTranscription);
      setIsTranscribing(false);
      setAudioLevel(0);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => {
      if (timerRef?.current) {
        clearInterval(timerRef?.current);
      }
    };
  }, []);

  if (isTranscribing) {
    return (
      <div className="flex items-center justify-center p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-muted-foreground">Transcribing audio...</span>
        </div>
      </div>
    );
  }

  if (isRecording) {
    return (
      <div className="p-4 bg-gradient-to-r from-error/10 to-error/20 rounded-lg border border-error/30">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-error rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-foreground">Recording...</span>
            <span className="text-sm text-muted-foreground">{formatTime(recordingTime)}</span>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={stopRecording}
            iconName="Square"
            iconSize={14}
          >
            Stop
          </Button>
        </div>
        {/* Audio Level Visualization */}
        <div className="flex items-center space-x-1 mb-2">
          {Array.from({ length: 20 })?.map((_, index) => (
            <div
              key={index}
              className="w-1 bg-error rounded-full transition-all duration-100"
              style={{
                height: `${Math.max(4, (audioLevel * (index + 1)) / 20)}px`,
                opacity: audioLevel > (index * 5) ? 1 : 0.3
              }}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Speak clearly about how you're feeling...
        </p>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={startRecording}
      disabled={disabled}
      className="floating-interaction"
      title="Voice input"
    >
      <Icon name="Mic" size={18} />
    </Button>
  );
};

export default VoiceInput;