import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Video from 'react-native-video';
import Slider from '@react-native-community/slider';
import Header from '../components/Header';

export default function VideoPlayerScreen() {
  const playerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handleProgress = data => setCurrentTime(data.currentTime);
  const handleLoad = data => setDuration(data.duration);

  const seek = secs => {
    const newTime = Math.max(0, Math.min(currentTime + secs, duration));
    playerRef.current?.seek(newTime);
    setCurrentTime(newTime);
  };

  const formatTime = secs => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <View style={styles.container}>

        <Header title='Vide Player'/>
      <Video
        ref={playerRef}
        source={{
          uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        }}
        style={styles.video}
        resizeMode="contain"
        controls={false} 
        paused={paused}
        muted={muted}
        onProgress={handleProgress}
        onLoad={handleLoad}
      />

    
      <View style={styles.progressContainer}>
        <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={currentTime}
          minimumTrackTintColor="#22c55e"
          maximumTrackTintColor="#6b7280"
          thumbTintColor="#22c55e"
          onSlidingComplete={value => {
            playerRef.current?.seek(value);
            setCurrentTime(value);
          }}
        />
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#f43f5e' }]}
          onPress={() => seek(-10)}
        >
          <Text style={styles.btnText}>⏪ -10s</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#2563eb' }]}
          onPress={() => setPaused(!paused)}
        >
          <Text style={styles.btnText}>{paused ? '▶️ Play' : '⏸ Pause'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#22c55e' }]}
          onPress={() => seek(10)}
        >
          <Text style={styles.btnText}>+10s ⏩</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#eab308' }]}
          onPress={() => setMuted(!muted)}
        >
          <Text style={styles.btnText}>{muted ? '🔇 Unmute' : '🔊 Mute'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#10b981' }]}
          onPress={() => playerRef.current?.presentFullscreenPlayer()}
        >
          <Text style={styles.btnText}>📺 Fullscreen</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  video: { flex: 1 },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    backgroundColor: '#111827',
  },
  slider: { flex: 1, marginHorizontal: 10 },
  timeText: { color: '#fff', fontSize: 12, width: 40, textAlign: 'center' },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#111827',
  },
  btn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
});
